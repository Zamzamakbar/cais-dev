// src/shared/presentation/components/loader/skeleton/InputFieldSkeleton.js
import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

function InputFieldSkeleton({ width = "w-full", className = "" }) {
  return (
    <div className={`${width} mx-auto`} >
      <Skeleton
        height={40} // Samakan dengan h-10 (2.5rem atau ~40px)
        width="100%"
        baseColor="#e0e0e0"
        highlightColor="#ffffff"
        duration={1.5} // Ubah ke duration untuk react-loading-skeleton
        enableAnimation={true}
        className={`${className}`}
        style={{borderRadius:'7px'}}
      />
    </div>
  );
}

export default InputFieldSkeleton;