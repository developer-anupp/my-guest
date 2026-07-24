class RoomStatus:
    AVAILABLE = "AVAILABLE"
    OCCUPIED = "OCCUPIED"
    DIRTY = "DIRTY"
    MAINTENANCE = "MAINTENANCE"


ROOM_STATUS_LABELS = {
    RoomStatus.AVAILABLE: "Available",
    RoomStatus.OCCUPIED: "Occupied",
    RoomStatus.DIRTY: "Needs Cleanup",
    RoomStatus.MAINTENANCE: "Maintenance",
}


ROOM_STATUS_UI = {
    RoomStatus.AVAILABLE: {
        "className": "available",
        "badgeVariant": "success",
        "icon": "check_circle",
        "priority": 3,
    },

    RoomStatus.OCCUPIED: {
        "className": "occupied",
        "badgeVariant": "warning",
        "icon": "hotel",
        "priority": 2,
    },

    RoomStatus.DIRTY: {
        "className": "dirty",
        "badgeVariant": "danger",
        "icon": "cleaning_services",
        "priority": 1,
    },

    RoomStatus.MAINTENANCE: {
        "className": "maintenance",
        "badgeVariant": "secondary",
        "icon": "construction",
        "priority": 0,
    },
}
# class RoomStatus:
#     AVAILABLE = "AVAILABLE"
#     OCCUPIED = "OCCUPIED"
#     DIRTY = "DIRTY"


# ROOM_STATUS_LABELS = {
#     RoomStatus.AVAILABLE: "Available",
#     RoomStatus.OCCUPIED: "Occupied",
#     RoomStatus.DIRTY: "Needs Cleanup"
# }

# ROOM_STATUS_UI = {
#     RoomStatus.AVAILABLE: {
#         "color": "green",
#         "icon": "check_circle",
#     },
#     RoomStatus.OCCUPIED: {
#         "color": "blue",
#         "icon": "hotel",
#     },
#     RoomStatus.DIRTY: {
#         "color": "orange",
#         "icon": "cleaning_services",
#     },
# }