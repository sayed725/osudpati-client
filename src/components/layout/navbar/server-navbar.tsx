import { categoryService } from "@/features/category/services/category.service";
import ClientNavbar from "./client-navbar";

const ServerNavbar = async () => {
  const categories = await categoryService.getAll({ limit: 8 });

  return <ClientNavbar categories={categories.data} />;
};

export default ServerNavbar;
