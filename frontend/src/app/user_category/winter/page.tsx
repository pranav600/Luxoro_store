import CategoryPage from "@/components/product/CategoryPage";

export default function WinterPage() {
  return (
    <CategoryPage
      config={{
        category: "winter",
        title: "Winter Section",
        filterGroups: [
          {
            key: "winterType",
            label: "Type",
            options: [
              { label: "Jacket", value: "jacket" },
              { label: "Hoodie", value: "hoodie" },
              { label: "Sweatshirt", value: "sweatshirt" },
              { label: "Hats", value: "hats" },
            ],
          },
          {
            key: "winterStyle",
            label: "Style",
            options: [
              { label: "Solid", value: "solid" },
              { label: "Printed", value: "printed" },
              { label: "Puffer", value: "puffer" },
              { label: "Leather", value: "leather" },
            ],
          },
          {
            key: "gender",
            label: "Gender",
            options: [
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
            ],
          },
        ],
      }}
    />
  );
}
