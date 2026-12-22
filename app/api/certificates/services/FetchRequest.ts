import { Certificate } from "@/app/certificates/types/Certificate";
import axios from "axios";
import { useCallback, useState } from "react";

export const useDataFetching = () => {
  const [fetchLoading, setFetchLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setFetchLoading(true);
      const response = await axios.get<Record<string, Certificate[]>>(
        "/api/certificates"
      );

      if (response.status === 200) {
        return response.data;
      }

      console.error("Error while fetching data:", response.data);
      return {};
    } catch (error) {
      console.error("Error during data fetch:", error);
      return {};
    } finally {
      setFetchLoading(false);
    }
  }, []);

  return { fetchData, fetchLoading };
};