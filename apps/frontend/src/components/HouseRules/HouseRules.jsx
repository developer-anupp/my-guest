import { useNavigate } from "react-router-dom";
import "./HouseRules.css";
import { useState } from "react";
import { ROUTES } from "@src/constants/routes";

const rules = [
  {
    no: 1,
    title: "RIGHTS OF THE MANAGEMENT",
    content:
      "It is agreed that the guest will conduct him/herself in a respectable manner and not cause any disturbance within the hotel premises. The management reserves to itself absolute right of admission to any person in the hotel premises. The management has the right to change the room allotted to the guest at anytime, without assigning any reason thereof and without any previous notice or to shift the guest to any suitable position. The management claims absolute control of the whole of the hotel premises.",
  },

  {
    no: 2,
    title: "GUEST'S BELONGINGS",
    content:
      "Guests are particularly requested to secure the bolts of the door and windows of their rooms when going out or when going to bed and not to leave the key in the key hole. The management will in no way whatsoever be responsible for any loss and/or damage to the guest's cash, belongings or any other property from the hotel room or premises or any other part of the hotel for any cause whatsoever including theft or pilferage.",
  },

  {
    no: 3,
    title: "RELATION BETWEEN THE MANAGEMENT AND GUESTS",
    content:
      "The hotel management shall always be deemed to be in possession and control of the hotel premises and every part thereof.",
  },

  {
    no: 4,
    title: "ADMISSION AND TARIFF",
    content:
      "Guests should fill in and sign the guest registration card at the reception and obtain a keycard with tariff card.",
  },

  {
    no: 5,
    title: "GUEST'S VISITORS",
    content:
      "The visitors or servants of guests are not allowed in the room at any time during the day or night. They may be entertained in the lounge.",
  },

  {
    no: 6,
    title: "FOOD & BEVERAGE",
    content:
      "As per policy food or liquor of any kind is not allowed to be brought into the hotel. In case food or beverages are brought in and consumed in the hotel, the hotel is entitled to make an extra charge. Besides guests have to follow government rules and regulations.",
  },

  {
    no: 7,
    title: "SETTLEMENT OF BILLS",
    content:
      "Bills must be settled on presentation by cash or credit/debit card. Cheques are not accepted.",
  },

  {
    no: 8,
    title: "MANAGEMENT'S LIEN IN GUEST'S LUGGAGE AND BELONGINGS",
    content:
      "In the case of default in payment of dues by a guest, the management shall have a lien on the luggage and belongings and be entitled to detain the same or to sell or auction such property at any time without reference to the guest and appropriate the net sale proceeds towards the amount due by the guest without prejudice to the management's right to adopt such further recovery proceedings as may be required.",
  },

  {
    no: 9,
    title: "CHECK IN / CHECK OUT TIME IS 12.00 NOON",
    content:
      "The guest shall vacate the room allotted to him on expiry of the period of occupation granted to the guest. Should the guest fail to vacate the room on expiry of the period the management has right to remove the guest and his/her belongings from the room occupied by the guest.",
  },

  {
    no: 10,
    title: "GAMBLING",
    content:
      "Gambling of any sort which is not allowed as per government rules is prohibited in the hotel premises and the management will not be responsible for the consequence arising thereof. The sole responsibility will be that of the guest only.",
  },

  {
    no: 11,
    title: "HAZARDOUS GOODS",
    content:
      "Bringing into and/or storing of exposed cinema films or any other articles of combustible or hazardous nature and/or prohibited goods and/or goods of objectionable nature is prohibited. The guest shall be solely liable and responsible to the management, its other guests, invitees, visitors, agents and servants for all loss, financial or other, and damage that may be caused by such articles or as a result of the guest's own negligence and non-observance of any and all instructions.",
  },

  {
    no: 12,
    title: "IDENTITY",
    content:
      "The identity issued by the guest to the hotel management at the time of check in should be valid as per government rules and regulations. Any fraudulent identity card/paper issued by guest and consequences arising out of it shall be the sole responsibility of the guest only.",
  },

  {
    no: 13,
    title: "USE OF HOTEL FACILITIES",
    content:
      "The guests shall use all the facilities and services available at the hotel with care and caution and entirely at the guest's risk. The guest agrees to abide by and follow all instructions placed by the management. The management shall not be responsible for any injury to the guest or damage to the guest's goods that may be caused as a result of use of the facilities or services for any reason whatsoever.",
  },

  {
    no: 14,
    title: "ELECTRICITY AND WATER",
    content:
      "Guests are specially requested to switch off the lights, fan, A/C units etc. whenever not in use. This is not only to economise the use of electricity and water but also to ensure safety of equipment and avoid inconvenience to other residents. No heaters will be allowed inside the room.",
  },

  {
    no: 15,
    title: "DAMAGE OF PROPERTY",
    content:
      "The guest will be held responsible for any loss or damage or prejudice to the hotel property caused by themselves, their friends and any person for whom they are responsible.",
  },

  {
    no: 16,
    title: "APPLICATION OF LAW, GOVERNMENT RULES AND REGULATIONS",
    content:
      "The guest is requested to observe, abide by, conform to and be bound to all applicable acts and laws and the government rules and regulations in force from time to time.",
  },

  {
    no: 17,
    title: "AMENDMENT OF RULES",
    content:
      "The management reserves to itself the right to add to, alter or amend any of the above terms, conditions and rules at any time without notice.",
  },
];

export default function HouseRules() {
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  const handleAgree = () => {
    navigate(ROUTES.ADDITIONAL_GUESTS_DOCUMENTS);
  };
  return (
    <div className="houseRulesPage sheet a4">
      <div>
        <div className="houseRulesHeader">
          <h1>HOUSE RULES</h1>

          <p>
            The following are the terms and conditions of the agreement between
            the guest(s) and PHOENIX HOLIDAYS (hereafter called the management)
            regarding the services provided to the guest, and do's and don'ts,
            along with other rules and regulations to follow by the guests.
          </p>
        </div>

        <div className="rulesGrid">
          {rules.map((rule) => (
            <div key={rule.no} className="ruleCard">
              <div className="ruleTitle">
                {rule.no}. {rule.title}
              </div>

              <div className="ruleContent">{rule.content}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="agreeContainer">
        <label className="agreeCheckbox">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />

          <span>
            I have read, understood and agree to abide by the House Rules and
            regulations of Phoenix Holidays.
          </span>
        </label>
      </div>
      <div className="actionFooter">
        <button className="nextBtn" disabled={!agreed} onClick={handleAgree}>
          I Agree & Continue
        </button>
      </div>
    </div>
  );
}
