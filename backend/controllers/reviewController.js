const Review = require("../models/reviewModel");

const createReview = async (req, res) => {
    try {
        const { product_id, rating, comment } = req.body;
        const userId = req.user.id;

        if (!product_id || !rating) {
            return res.status(400).json({
                success: false,
                message: "Product ID and rating are required"
            });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        const existingReview = await Review.findOne({
            where: { 
                product_id,
                user_id 
            }
        });

        if (existingReview) {
            return res.status(409).json({
                success: false,
                message: "You have already reviewed this product"
            });
        }

        const Review = await Review.create({
            product_id,
            user_id: userId,
            rating,
            comment: comment || null
        });

        return res.status(201).json({
            success: true,
            message: "Review created successfully",
            review: Review
        });

    } catch (error) {
        console.error("Create review error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }    
}
const deleteReview = async (req, res) => {
    try {
        const reviewId = req.params.id;
        const userId = req.user.id;

        if (!reviewId) {
            return res.status(400).json({
                success: false,
                message: "Review ID is required"
            });
        }

        const review = await Review.findOne({
            where: { review_id: reviewId, user_id: userId } 
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        if (review.user_id !== userId) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized to delete this review"
            });
        }

        await review.destroy();

        return res.status(200).json({
            success: true,
            message: "Review deleted successfully"
        });

    } catch (error) {
        console.error("Delete review error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
        
    }
};

// GET review by ID (for edit prefill)
const getReviewById = async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Only owner can edit
    if (review.userId !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(review);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE review
const updateReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { rating, comment } = req.body;
        const userId = req.user.id;

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        const review = await Review.findOne({
            where: { review_id: id, user_id: userId }
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found or unauthorized"
            });
        }

        await review.update({ rating, comment });

        return res.status(200).json({
            success: true,
            message: "Review updated successfully",
            review
        });

    } catch (error) {
        console.error("Update review error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



module.exports = {
    createReview,
    deleteReview,
    getReviewById,
    updateReview
    
};
