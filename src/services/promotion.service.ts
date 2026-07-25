export type CouponValidationResult = {
  valid: boolean;
  code: string;
  discountAmount: number;
  message: string;
  reason?: "INVALID" | "EXPIRED" | "MINIMUM_ORDER_NOT_MET";
};

class PromotionService {
  private mockCoupons = {
    "MADRAS10": {
      type: "percentage" as const,
      value: 0.1,
      minOrder: 500,
      maxDiscount: 150
    },
    "WELCOME100": {
      type: "flat" as const,
      value: 100,
      minOrder: 799
    },
    "FREEDOM50": {
      type: "flat" as const,
      value: 50,
      minOrder: 399
    }
  };

  async validateCoupon(code: string, subtotal: number): Promise<CouponValidationResult> {
    // Simulate network
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const upperCode = code.trim().toUpperCase();
    const coupon = this.mockCoupons[upperCode as keyof typeof this.mockCoupons];

    if (!coupon) {
      return {
        valid: false,
        code: upperCode,
        discountAmount: 0,
        message: "Invalid or expired coupon code",
        reason: "INVALID"
      };
    }

    if (subtotal < coupon.minOrder) {
      return {
        valid: false,
        code: upperCode,
        discountAmount: 0,
        message: `Add ₹${coupon.minOrder - subtotal} more to use this coupon`,
        reason: "MINIMUM_ORDER_NOT_MET"
      };
    }

    let discount = 0;
    if (coupon.type === "percentage") {
      discount = subtotal * coupon.value;
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    } else {
      discount = coupon.value;
    }

    return {
      valid: true,
      code: upperCode,
      discountAmount: discount,
      message: "Coupon applied successfully"
    };
  }
}

export const promotionService = new PromotionService();
