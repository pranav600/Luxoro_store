import CategoryPage from "@/components/product/CategoryPage";

export default function AccessoriesPage() {
  return (
    <CategoryPage
      config={{
        category: "accessories",
        title: "Accessories Section",
        filterGroups: [
          {
            key: "accessoriesType",
            label: "Type",
            options: [
              { label: "Perfumes", value: "perfumes" },
              { label: "Boxers", value: "boxers" },
              { label: "Socks", value: "socks" },
              { label: "Belts", value: "belts" },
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
