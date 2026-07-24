from models.check_in import CheckIn
from models.guest import Guest

from constants.checkin_status import CheckInStatus

from constants.work_queue_actions import (
    WorkQueueAction,
    WORK_QUEUE_ACTION_LABELS,
)

from constants.work_queue_line_types import (
    WorkQueueLineType,
)

from constants.work_queue_messages import (
    WorkQueueMessage,
)
from constants.work_queue_item_types import (
    WorkQueueItemType,
)
from constants.workflows import Workflow
from constants.work_queue_action_types import (
    WorkQueueButtonVariant,
)

class WorkQueueService:

    def __init__(self, db):
        self.db = db

    # ------------------------------------------------------------------
    # Builders
    # ------------------------------------------------------------------

    def build_line(self, text, line_type, icon=None,
    color=None,
    tooltip=None,):

        return {
            "text": text,
            "type": line_type,
            "icon": icon,
            "color": color,
            "tooltip": tooltip,
        }

    def build_action(self, action_id, button_variant):

        return {
            "id": action_id,
            "label": WORK_QUEUE_ACTION_LABELS[action_id],
            "buttonVariant": button_variant,
        }

    def build_widget(
        self,
        widget_id,
        title,
        items,
        display_order,
        empty_message="Nothing pending",
    ):
        return {
            "id": widget_id,
            "title": title,
            "count": len(items),
            "displayOrder": display_order,
            "emptyMessage": empty_message,
            "items": items,
        }

    # ------------------------------------------------------------------
    # Dashboard
    # ------------------------------------------------------------------

    def get_queue(self):

        widgets = []

        pending_registrations = self.get_pending_registration_reviews()

        if pending_registrations:
            widgets.append(
                self.build_widget(
                    widget_id="pendingRegistrations",
                    title="Pending Registrations",
                    items=pending_registrations,
                    display_order=1,
                    empty_message="No pending registrations",
                )
            )

        room_assignments = self.get_room_assignments()

        if room_assignments:
            widgets.append(
                self.build_widget(
                    widget_id="roomAssignments",
                    title="Room Assignments",
                    items=room_assignments,
                    display_order=2,
                    empty_message="No room assignments pending",
                )
            )

        today_checkouts = self.get_today_checkouts()

        if today_checkouts:
            widgets.append(
                self.build_widget(
                    widget_id="todayCheckouts",
                    title="Today's Check-outs",
                    items=today_checkouts,
                    display_order=3,
                    empty_message="No check-outs today",
                )
            )

        payment_pending = self.get_payment_pending()

        if payment_pending:
            widgets.append(
                self.build_widget(
                    widget_id="paymentPending",
                    title="Pending Payments",
                    items=payment_pending,
                    display_order=4,
                    empty_message="No pending payments",
                )
            )

        widgets.sort(key=lambda widget: widget["displayOrder"])

        return {
            "widgets": widgets,
        }

    # ------------------------------------------------------------------
    # Pending Registration Review
    # ------------------------------------------------------------------

    def get_pending_registration_reviews(self):

        rows = (
            self.db.query(
                CheckIn,
                Guest,
            )
            .join(
                Guest,
                Guest.id == CheckIn.guest_id,
            )
            .filter(
                CheckIn.status == CheckInStatus.REG_FORM_FILLED
            )
            .order_by(CheckIn.created_on.asc())
            .all()
        )

        items = []

        for checkin, guest in rows:

            items.append(

                {
                    "id": str(checkin.id),

                    # Used by frontend routing
                    "workflow": Workflow.CHECKIN,

                    # Business operation
                    "workItemType": WorkQueueItemType.REGISTRATION_REVIEW,

                    # Database entity
                    "entityType": "CHECKIN",

                    "entityId": str(checkin.id),

                    # Priority
                    "priority": "NORMAL",

                    # Current workflow status
                    "status": checkin.status,

                    "createdOn": checkin.created_on,

                    # Display content
                    "lines": [

                        self.build_line(
                            guest.name,
                            WorkQueueLineType.TITLE,
                            icon="person",
                        ),

                        self.build_line(
                            WorkQueueMessage.REGISTRATION_PENDING_REVIEW,
                            WorkQueueLineType.SUBTITLE,
                            icon="assignment",
                        ),

                        self.build_line(
                            f"Arrival : {checkin.checked_in_on.strftime('%d %b %Y') if checkin.checked_in_on else '-'}",
                            WorkQueueLineType.CAPTION,
                            icon="calendar_month",
                        ),
                    ],

                    "actions": [

                        self.build_action(
                            WorkQueueAction.OPEN,
                            WorkQueueButtonVariant.PRIMARY,
                        ),

                    ],
                }

            )

        return items

    # ------------------------------------------------------------------
    # Future widgets
    # ------------------------------------------------------------------

    def get_room_assignments(self):

        return []

    def get_today_checkouts(self):

        return []

    def get_payment_pending(self):

        return []
    
    