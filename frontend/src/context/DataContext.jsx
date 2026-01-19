import { useEffect, useState, useContext, createContext } from "react";
import axiosClient from "../utils/axios-client";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    
    const [data, setdata] = useState(null);

    const getData = () => {
        axiosClient
        .get("/data")
        .then((response) => {
            console.log("data fetched:", response.data);
            setdata(response.data);
        })
        .catch((error) => {
            console.error("Error fetching data:", error);
        });
    };

    const postData = (newData) => {
        axiosClient
        .post("/data", newData)
        .then((response) => {
            console.log("data posted:", response.data);
            setdata(response.data);
        })
        .catch((error) => {
            console.error("Error posting data:", error);
        });
    }

    return (
        <DataContext.Provider
            value={{ data, getData, postData}}
        >
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    return useContext(DataContext);
};