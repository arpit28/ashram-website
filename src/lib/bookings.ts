import { pb } from "./pocketbase";

/**
 * Check if a room type is available for given dates
 * @param roomTypeId - Room type ID from rooms collection
 * @param checkIn - Check-in date (ISO string)
 * @param checkOut - Check-out date (ISO string)
 * @returns boolean - true if available, false if not
 */
export async function isRoomTypeAvailable(
  roomTypeId: string,
  checkIn: string,
  checkOut: string
): Promise<boolean> {
  // Query bookings that overlap with requested dates
  // Overlap condition: existing check-in < new check-out AND existing check-out > new check-in
  const query = pb.collection("bookings").getFullList({
    filter: `room_type="${roomTypeId}" AND status!="cancelled" AND status!="expired" AND status!="rejected" AND status!="pending" AND (
      (check_in < "${checkOut}") AND (check_out > "${checkIn}")
    )`,
    sort: "check_in:asc",
  });

  const bookings = await query;

  // If any booking overlaps, room is not available
  return bookings.length === 0;
}

/**
 * Get available room types for given dates
 * @param checkIn - Check-in date (ISO string)
 * @param checkOut - Check-out date (ISO string)
 * @returns Array of { id, name, capacity, price_per_night }
 */
export async function getAvailableRoomTypes(
  checkIn: string,
  checkOut: string
): Promise<Array<{
  id: string;
  name: string;
  capacity: number;
  price_per_night: number;
}>> {
  const allRooms = await pb.collection("rooms").getFullList();

  const availableRooms = await Promise.all(
    allRooms.map(async (room) => {
      const isAvailable = await isRoomTypeAvailable(
        room.id,
        checkIn,
        checkOut
      );
      if (isAvailable) {
        return {
          id: room.id,
          name: room.name,
          capacity: room.capacity,
          price_per_night: room.price_per_night,
        };
      }
      return null;
    })
  );

  return availableRooms.filter((room) => room !== null);
}