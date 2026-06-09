from db.database import engine
from db.models.guest import Guest
from db.models.check_in import CheckIn
from db.models.foreign_national import ForeignNationalDetail

from db.database import Base

Base.metadata.create_all(bind=engine)

print("Database initialized")
