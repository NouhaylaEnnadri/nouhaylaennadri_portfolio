import { getCategoryByPost, getPosts } from "@/services";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const PostCard = ({ category }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        let result;
        if (category) {
          result = await getCategoryByPost(category);
        } else {
          result = await getPosts();
        }
        setPosts(result || []);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [category]);

  return (
    <div className="space-y-6">
      {loading && <p className="text-base-content/70">Loading...</p>}
      {!loading && posts.length === 0 && (
        <div className="border border-secondary/30 bg-base-200/70 p-6 text-base-content/80">
          Posts are not available right now.
        </div>
      )}
      {posts.map((post) => {
        const node = post.node || post;
        const featuredImage = node.featuredImage?.url;

        return (
        <Link
          key={node.slug}
          href={`/posts/${node.slug}`}
          passHref
          className="block"
        >
          <div className="p-4 border border-neutral-200 dark:border-neutral-700 bg-opacity-10 rounded-lg transition-transform transform hover:scale-105 hover:bg-opacity-20 cursor-pointer">
            {featuredImage && (
              <div className="relative mb-4">
                <Image
                  unoptimized
                  src={featuredImage}
                  alt={node.title}
                  className="w-full h-60 object-cover rounded-t-lg"
                  width={600}
                  height={400}
                />
              </div>
            )}

            <div className="mb-4 flex flex-wrap gap-2">
              {(node.category || []).map((cat) => (
                <span
                  key={cat.slug || cat.name}
                  className="inline-block px-3 py-1 text-xs font-medium border border-secondary border-opacity-30 rounded-lg transition-all duration-300 ease-in-out hover:bg-secondary hover:bg-opacity-10"
                >
                  {cat.name}
                </span>
              ))}
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-base-content mb-4 hover:text-secondary hover:text-opacity-70 transition-colors duration-300">
                {node.title}
              </h1>

              <blockquote className="border-l-4 border-secondary pl-4 italic text-base-content mb-6">
                {node.excerpt}
              </blockquote>
            </div>
          </div>
        </Link>
      )})}
    </div>
  );
};

export default PostCard;
