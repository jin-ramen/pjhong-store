export const productQuery = `
  query ProductQuery($handle: String) {
    product(handle: $handle) {
      id
      title
      handle
      featuredImage {
        url 
        altText
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      variants(first: 1) {
        edges {
          node {
            id
          }
        }
      }
    }
  }
`;

export const allProductsQuery = `
  query getProducts($first: Int) {
    products(first: $first) {
      edges {
        cursor
        node {
          id
          title
          handle
          productType
          featuredImage {
            url 
            altText
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
              }
            }
          }
        }
      }
    }
  }
`

export const productTypesQuery = `
  query getProductTypes($first: Int!) {
    productTypes(first: $first) {
      edges {
        node
      }
    }
  }
`
