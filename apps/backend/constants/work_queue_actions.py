class WorkQueueAction:
    OPEN = "OPEN"
    REVIEW = "REVIEW"
    ASSIGN_ROOM = "ASSIGN_ROOM"
    EDIT = "EDIT"
    CHECK_IN = "CHECK_IN"
    CHECK_OUT = "CHECK_OUT"
    CANCEL = "CANCEL"
    VIEW = "VIEW"


WORK_QUEUE_ACTION_LABELS = {
    WorkQueueAction.OPEN: "Open",
    WorkQueueAction.REVIEW: "Review",
    WorkQueueAction.ASSIGN_ROOM: "Assign Room",
    WorkQueueAction.EDIT: "Edit",
    WorkQueueAction.CHECK_IN: "Check In",
    WorkQueueAction.CHECK_OUT: "Check Out",
    WorkQueueAction.CANCEL: "Cancel",
    WorkQueueAction.VIEW: "View",
}