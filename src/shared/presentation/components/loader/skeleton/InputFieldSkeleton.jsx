import React from "react";
import ContentLoader from "react-content-loader";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css"; // Pastikan CSS diimpor

const InputFieldSkeleton = ({ width = 'w-full'}) => {
    return (
        <div className={`${width }`}>
            <Skeleton
                height={35}
                width={"100%"}
                baseColor="#e0e0e0"
                highlightColor="#ffffff"
                animationDuration={1.5}
                enableAnimation={true} // Pastikan animasi aktif
                style={{ display: "inline-block", borderRadius: '7px' }} // Tambahkan borderRadius untuk tampilan yang lebih baik
            />
        </div>
    );
};

export default InputFieldSkeleton;