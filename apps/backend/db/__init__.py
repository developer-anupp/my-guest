from db.database import engine
from models.guest import Guest
from models.check_in import CheckIn
from models.foreign_national import ForeignNationalDetail

from db.database import Base

Base.metadata.create_all(bind=engine)

print("Database initialized")
