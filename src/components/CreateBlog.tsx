import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogApi";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const CreateBlog = () => {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  const handleSubmit = () => {
    mutation.mutate({
      title,
      description,
      content,
      date: new Date().toISOString(),
      category: ["GENERAL"],
      coverImage: "",
    });

    setTitle("");
    setDescription("");
    setContent("");
  };

  return (
    <div className="mt-6 space-y-3">
      <h2 className="font-bold">Create New Blog</h2>

      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <Textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <Button
  onClick={handleSubmit}
  className="bg-blue-600 hover:bg-blue-700 text-white transition"
>
  Create Blog
</Button>

    </div>
  );
};

export default CreateBlog;
