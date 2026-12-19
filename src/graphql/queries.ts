export const GET_COUPONS = `
  query GetCoupons {
    coupons {
      id
      code
      discountPercentage
      expiresAt
    }
  }
`;

export const GET_NOTICES = `
  query GetNotices {
    notices {
      id
      title
      content
      date
    }
  }
`;
