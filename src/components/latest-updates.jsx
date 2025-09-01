// src/components/MarvelComics.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import md5 from "crypto-js/md5";

export default function MarvelComics() {
  const [comics, setComics] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComics = async () => {
      try {
        const ts = Date.now().toString();
        const publicKey = `d1005e4759cdb44e91d0c5860f6919ae`;
        const privateKey = `ba60782f6d6427e2776d8fc2de3855240d37e94d`;
        const hash = md5(ts + privateKey + publicKey).toString();

        const res = await axios.get(
          "https://gateway.marvel.com/v1/public/comics",
          {
            params: {
              ts,
              apikey: `d1005e4759cdb44e91d0c5860f6919ae`,
              hash,
              orderBy: "-onsaleDate",
              limit: 10,
            },
          }
        );

        setComics(res.data.data.results);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch Marvel comics.");
      }
    };

    fetchComics();
  }, []);

  if (error) {
    return (
      <div className="absolute p-4 bottom-0 top-1/4 left-0 right-0 w-10/12 min-h-10/12 bg-[#111111] bg-opacity-90 backdrop-blur-md shadow-2xl rounded-xl mx-auto overflow-y-auto scrollbar-hide">
        <div className="flex items-center justify-center h-full">
          <p className="text-red-400 text-center">
            {error}
            <br />
            <span className="text-sm text-gray-400">Please try refreshing the page</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute p-4 bottom-0 top-1/4 left-0 right-0 w-10/12 min-h-10/12 bg-opacity-90 backdrop-blur-md shadow-2xl rounded-xl mx-auto overflow-y-auto scrollbar-hide">
      <ul className="space-y-6">
        {comics.map((comic) => (
          <li
            key={comic.id}
            className="flex flex-row bg-[#111111] bg-opacity-80 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="w-36 h-52 flex-shrink-0 flex items-center justify-center bg-white">
              <img
                src={`${comic.thumbnail.path}.${comic.thumbnail.extension}`}
                alt={comic.title}
                className="w-full h-full object-cover object-center rounded-md shadow-sm "
                style={{ aspectRatio: "2/3" }}
              />
            </div>
            <div className="flex flex-col justify-between p-4 flex-1">
              <div>
                <h3 className="font-bold text-lg mb-1 text-white">{comic.title}</h3>
                <p className="text-xs text-gray-500 mb-2">
                  {comic.dates.find((d) => d.type === "onsaleDate")?.date
                    ? new Date(comic.dates.find((d) => d.type === "onsaleDate")?.date).toLocaleDateString()
                    : "No date"}
                </p>
                <p className="text-sm text-white">
                  {comic.description ? comic.description : "No description."}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
