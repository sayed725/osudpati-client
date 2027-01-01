import { categoryService } from "@/features/category/services/category.service";
import ClientNavbar from "./client-navbar";

const ServerNavbar = async () => {
  const categories = await categoryService.getAll({
    limit: 8,
    sortBy: "order",
    sortOrder: "asc",
  });

  return <ClientNavbar categories={categories.data} />;
};

export default ServerNavbar;
