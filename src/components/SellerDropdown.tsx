import React from "react";
import { Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import type {Seller} from "../types/Seller.ts";


interface SellerDropdownProps {
  sellers: Seller[];
  selectedSeller: string;
  setSelectedSeller: (seller: string) => void;
}

const SellerDropdown: React.FC<SellerDropdownProps> = ({
  sellers,
  selectedSeller,
  setSelectedSeller,
}) => {
  const handleChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    setSelectedSeller(event.target.value as string);
  };

  return (
    <FormControl sx={{ minWidth: 200}}>
      <InputLabel id="seller-select-label">Seller</InputLabel>
      <Select
        labelId="seller-select-label"
        value={selectedSeller}
        onChange={handleChange}
        label="Seller"
        sx={{bgcolor:"white"}}
      >
        <MenuItem value="All">All</MenuItem>
        {sellers.map((s) => (
          <MenuItem key={s.sellerName} value={s.sellerName}>
            {s.sellerName}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default SellerDropdown;
