"use client"

import { useEffect, useState } from "react"

export default function VideoPreview({ title, price, poster }) {
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    // Auto-play animation
    setIsAnimating(true)
  }, [])

  return (
    <div className="relative w-full aspect-video bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <style>{`
          @keyframes slideIn {
            from {
              transform: translateY(100%);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          
          @keyframes fadeInScale {
            from {
              transform: scale(0.8);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-20px);
            }
          }
          
          .video-preview-poster {
            animation: slideIn 0.8s ease-out forwards;
          }
          
          .video-preview-title {
            animation: fadeInScale 0.6s ease-out 0.2s forwards;
            opacity: 0;
          }
          
          .video-preview-price {
            animation: fadeInScale 0.6s ease-out 0.4s forwards;
            opacity: 0;
          }
          
          .video-preview-float {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>

        {/* Poster image */}
        {poster && (
          <img
            src={poster || "/placeholder.svg"}
            alt="Product"
            className="video-preview-poster absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

        {/* Content overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          <div className="video-preview-title">
            <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">{title}</h2>
          </div>

          <div className="video-preview-price mt-8">
            <p className="text-3xl md:text-4xl font-bold text-green-400 drop-shadow-lg">{price}</p>
            <p className="text-white mt-2 drop-shadow-lg">Limited Time Offer</p>
          </div>

          {/* Animated elements */}
          <div className="video-preview-float absolute top-8 right-8 w-16 h-16 bg-white/10 rounded-full backdrop-blur-md"></div>
          <div
            className="video-preview-float absolute bottom-8 left-8 w-20 h-20 bg-white/10 rounded-full backdrop-blur-md"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>
      </div>
    </div>
  )
}
