import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductReviewsApi } from "../services/api";

const ViewReview = () => {
  const navigate = useNavigate();
  const { productId } = useParams(); 
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await getProductReviewsApi(productId);
        setReviews(res.data.reviews);
      } catch (error) {
        console.error("Failed to load reviews");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [productId]);

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        ).toFixed(1)
      : 0;

  return (
    <div className="mt-24 bg-white rounded-[3rem] p-10 shadow-sm border border-pink-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h2 className="text-4xl font-bold text-pink-950 mb-2">
            Verified Reviews
          </h2>

          {reviews.length > 0 && (
            <div className="flex items-center gap-3">
              <div className="flex text-yellow-400 text-2xl">
                {"★".repeat(Math.round(averageRating))}
              </div>
              <span className="font-bold text-pink-900">
                {averageRating} / 5.0
              </span>
              <span className="text-pink-500 text-sm">
                ({reviews.length} Reviews)
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => navigate(`/addreview/${productId}`)}
          className="bg-pink-50 text-pink-700 px-6 py-3 rounded-xl font-bold hover:bg-pink-100 transition"
        >
          Write a Review
        </button>
      </div>

      {loading ? (
        <p className="text-center text-pink-600">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="text-center text-pink-600 text-lg font-medium">
          No reviews yet
        </p>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="p-6 bg-pink-50 border border-pink-100 rounded-2xl"
            >
              <div className="flex justify-between mb-2">
                <h4 className="font-bold text-pink-900">
                  {review.userName}
                </h4>
                <span className="text-sm text-pink-500">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="text-yellow-400 text-xl mb-2">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p className="text-pink-900">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewReview;
