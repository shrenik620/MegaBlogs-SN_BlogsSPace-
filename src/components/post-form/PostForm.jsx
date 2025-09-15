import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select } from ".."; // ⬅️ no RTE
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, getValues } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.$id || "",
      content: post?.content || "",
      status: post?.status || "active",
    },
  });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const [loading, setLoading] = useState(false);

  // Slug transformer
  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s+/g, "-");
    }
    return "";
  }, []);

  // Update slug on title change
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  // Submit handler
  const submit = async (data) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      let fileId = post?.featuredImage || null;

      if (data.image && data.image.length > 0) {
        const file = await appwriteService.uploadFile(data.image[0]);
        if (file) {
          if (post?.featuredImage) {
            await appwriteService.deleteFile(post.featuredImage);
          }
          fileId = file.$id;
        }
      }

      if (post) {
        const dbPost = await appwriteService.updatePost(post.$id, {
          ...data,
          featuredImage: fileId,
        });
        if (dbPost) navigate(`/post/${dbPost.$id}`);
      } else {
        if (!fileId) {
          alert("Please upload a featured image");
          setLoading(false);
          return;
        }
        const dbPost = await appwriteService.createPost({
          ...data,
          featuredImage: fileId,
          userId: userData.$id,
        });
        if (dbPost) navigate(`/post/${dbPost.$id}`);
      }
    } catch (error) {
      console.error("Post submission failed:", error);
      alert("Something went wrong while saving your post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="flex flex-col lg:flex-row lg:space-x-6 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8"
      encType="multipart/form-data"
    >
      {/* Left column */}
      <div className="w-full lg:w-2/3 space-y-4">
        <Input
          label="Title :"
          placeholder="Title"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          {...register("slug", {
            required: true,
            onChange: (e) =>
              setValue("slug", slugTransform(e.target.value), {
                shouldValidate: true,
              }),
          })}
        />

        {/* Textarea with white bg + responsive styling */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-semibold text-white">Content :</label>
          <textarea
            className="w-full h-60 p-3 text-black border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-y"
            placeholder="Write your content here..."
            defaultValue={getValues("content")}
            {...register("content", { required: true })}
          />
        </div>
      </div>

      {/* Right column */}
      <div className="w-full lg:w-1/3 space-y-4 mt-6 lg:mt-0">
        <Input
          label="Featured Image :"
          type="file"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image")}
        />

        {post && (
          <div className="w-full">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="rounded-lg w-full object-cover max-h-64"
            />
          </div>
        )}

        <Select
          options={["active", "inactive"]}
          label="Status"
          {...register("status", { required: true })}
        />

        <Button
          type="submit"
          disabled={loading}
          bgColor="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 disabled:cursor-not-allowed"
          className="w-full text-white font-semibold py-3 rounded-xl shadow-lg transition-transform duration-200 transform flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Publishing…
            </>
          ) : (
            "Publish"
          )}
        </Button>
      </div>
    </form>
  );
}
