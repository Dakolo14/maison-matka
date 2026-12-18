/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the old .html URLs working (bookmarks, search results, shared links).
  async redirects() {
    const map = {
      "/index.html": "/",
      "/about.html": "/about",
      "/story.html": "/story",
      "/career.html": "/careers",
      "/services.html": "/services",
      "/property.html": "/properties",
      "/properties.html": "/listings",
      "/listing.html": "/listings",
      "/listings.html": "/listings",
      "/investors.html": "/properties/investors",
      "/rent.html": "/properties/rent",
      "/contact.html": "/contact",
      "/team.html": "/contact",
      "/property-details.html": "/listings",
      "/application-form.html": "/listings",
      "/job-details.html": "/careers",
      "/job-apply.html": "/careers",
    };
    // Old detail links carried the id in the query string, e.g. property-details.html?id=3.
    const withQuery = [
      { source: "/property-details.html", key: "id", destination: "/listings/:id" },
      { source: "/application-form.html", key: "id", destination: "/listings/:id/apply" },
      { source: "/job-details.html", key: "job", destination: "/careers/:job" },
      { source: "/job-apply.html", key: "job", destination: "/careers/:job/apply" },
    ].map(({ source, key, destination }) => ({
      source,
      has: [{ type: "query", key, value: `(?<${key}>[a-z0-9-]+)` }],
      destination,
      permanent: true,
    }));

    return [
      ...withQuery,
      ...Object.entries(map).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
