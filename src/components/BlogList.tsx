import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogApi";
import BlogCard from "./BlogCard";
import SkeletonLoader from "./SkeletonLoader";

interface Props {
  onSelect: (id: number) => void;
}

const BlogList = ({ onSelect }: Props) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <SkeletonLoader />;

  if (error) return <p className="text-red-500">Error loading blogs</p>;

return (
  <div className="space-y-3 pr-2">
    {data?.map((blog) => (
      <BlogCard key={blog.id} blog={blog} onSelect={onSelect} />
    ))}
  </div>
);

};

export default BlogList;
