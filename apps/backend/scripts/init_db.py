from db.database import engine
from db.database import Base

# Core Models
from models.room import Room
from models.guest import Guest
from models.guest_document import GuestIdentityDocument
from models.check_in import CheckIn
from models.foreign_national import ForeignNationalDetail

Base.metadata.create_all(bind=engine)

print("Database initialized")