import CategoryPage from "@/components/product/CategoryPage";

export default function RoyalPage() {
  return (
    <CategoryPage
      config={{
        category: "royal",
        title: "Royal Section",
        filterGroups: [
          {
            key: "royalType",
            label: "Categories",
            options: [
              { label: "Suits", value: "suits" },
              { label: "Blazers", value: "blazers" },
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
