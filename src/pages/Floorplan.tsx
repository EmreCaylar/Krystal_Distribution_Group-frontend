import WarehouseFloorplan from "../components/WarehouseFloorPlan.tsx";
import PageLayout from "../layouts/PageLayout.tsx";
import {useFetchWarehouses} from "../hooks/useFetchWarehouses.ts";

const Floorplan = () =>{
    const { data: warehouses = [] } = useFetchWarehouses();
    console.log(warehouses)
    return (
    <PageLayout title="Floorplan">
    <WarehouseFloorplan
        warehouses={warehouses}
        selectedSeller="Company A"
    />
    </PageLayout>
    )
}

export default Floorplan;