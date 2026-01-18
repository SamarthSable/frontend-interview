import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogApi";
import SkeletonLoader from "./SkeletonLoader";
import { calculateReadTime, formatDate } from "../lib/utils";

interface Props {
  id: number | null;
}

const BlogDetail = ({ id }: Props) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["blog", id],
    queryFn: () => getBlogById(id as number),
    enabled: !!id,
  });

  if (!id) return <p className="text-gray-500">Select a blog to view details</p>;

  if (isLoading) return <SkeletonLoader />;

  if (error) return <p>Error loading blog</p>;

  return (
    <div className="space-y-4 text-gray-800 h-full overflow-y-auto pr-2">


      {/* IMAGE */}
<img
  src={data?.coverImage}
  className="w-full h-72 object-cover rounded-xl"
/>


      {/* CATEGORY */}
      <div className="flex gap-2">
        {data?.category.map((cat, index) => (
          <span
            key={index}
            className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* TITLE */}
      <h1 className="text-3xl font-bold">{data?.title}</h1>

      {/* META */}
      <div className="text-sm text-gray-500 flex gap-4">
        <span>{formatDate(data?.date || "")}</span>
        <span>{calculateReadTime(data?.content || "")}</span>
      </div>

      {/* CONTENT */}
      <p className="mt-4 text-gray-700 leading-relaxed whitespace-pre-line">
        {data?.content}
      </p>
    </div>
  );
};

export default BlogDetail;
