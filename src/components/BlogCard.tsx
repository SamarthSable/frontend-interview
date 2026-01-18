import type { Blog } from "../types/blog";
import { Card } from "@/components/ui/card";
import { calculateReadTime, formatDate } from "../lib/utils";

interface Props {
  blog: Blog;
  onSelect: (id: number) => void;
}

const BlogCard = ({ blog, onSelect }: Props) => {
  return (
<Card
  className="flex gap-4 p-4 cursor-pointer premium-card border bg-white"
  onClick={() => onSelect(blog.id)}
>

      {/* IMAGE */}
<img
  src={blog.coverImage}
  className="w-24 h-24 object-cover rounded-lg"
  alt="thumbnail"
/>


      {/* CONTENT */}
      <div className="flex flex-col gap-1">
        
        {/* CATEGORY */}
        <div className="flex gap-2">
          {blog.category.map((cat, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* TITLE */}
        <h2 className="font-bold text-lg">{blog.title}</h2>

        {/* META INFO */}
        <div className="text-xs text-gray-500 flex gap-3">
          <span>{formatDate(blog.date)}</span>
          <span>{calculateReadTime(blog.content)}</span>
        </div>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {blog.description}
        </p>
      </div>
    </Card>
  );
};

export default BlogCard;
