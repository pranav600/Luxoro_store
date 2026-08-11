import CategoryPage from "@/components/product/CategoryPage";

export default function SummerPage() {
  return (
    <CategoryPage
      config={{
        category: "summer",
        title: "Summer Section",
        filterGroups: [
          {
            key: "summerType",
            label: "Type",
            options: [
              { label: "Shirt", value: "shirt" },
              { label: "T-Shirt", value: "t-shirt" },
              { label: "Tank", value: "tank" },
            ],
          },
          {
            key: "summerStyle",
            label: "Style",
            options: [
              { label: "Solid", value: "solid" },
              { label: "Striped", value: "striped" },
              { label: "Printed", value: "printed" },
              { label: "Oversized", value: "oversized" },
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
