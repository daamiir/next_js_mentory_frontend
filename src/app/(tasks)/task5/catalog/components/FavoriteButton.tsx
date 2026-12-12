"use client";

import { useState } from "react";

interface Props {
  id: string;
  title: string;
}

const FavoriteButton = ({ id, title }: Props) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  return (
    <button
      type="button"
      className="border px-4 py-2 rounded hover:bg-black hover:text-white transition-colors"
      onClick={() => setIsFavorite((prev) => !prev)}
    >
      {isFavorite ? `"${title}" in favorites` : `Add "${title}" to favorites`}
    </button>
  );
};

export default FavoriteButton;
