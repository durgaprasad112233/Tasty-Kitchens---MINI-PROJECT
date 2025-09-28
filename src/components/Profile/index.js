import {IoIosArrowDown} from 'react-icons/io'
import {FaRupeeSign} from 'react-icons/fa'
import {BsFillPersonCheckFill} from 'react-icons/bs'
import {FcApproval, FcCheckmark} from 'react-icons/fc'
import Header from '../Header'
import './index.css'

const Profile = () => (
  <>
    <Header activeTabId="Profile" />
    <div className="profile-container">
      <div className="name-edit">
        <h1 className="name">
          Bejagam Durga Prasad
          <BsFillPersonCheckFill size="25" color="#37CB28" />
        </h1>

        <button type="button" className="edit-button">
          EDIT
        </button>
      </div>
      <p className="profile-desc">9948474321 dp@gmail.com</p>
      <hr className="profile-line" />

      <div className="profile-section">
        <div className="acc-main">
          <h1 className="profile-head">My Account</h1>
          <IoIosArrowDown color="#909090" />
        </div>
        <p className="profile-desc">Favorites, Hidden Hotels & Settings...</p>
      </div>
      <hr className="underline" />

      <div className="profile-section">
        <div className="acc-main">
          <h1 className="profile-head">Addresses</h1>
          <IoIosArrowDown color="#909090" />
        </div>
        <p className="profile-desc">Share,Edit & View Addresses</p>
      </div>
      <hr className="underline" />

      <div className="profile-section">
        <div className="acc-main">
          <h1 className="profile-head">My Vouchers</h1>
          <IoIosArrowDown color="#909090" />
        </div>
        <p className="profile-desc">Scratch and Win exciting Rewards</p>
      </div>
      <hr className="underline" />

      <div className="profile-section">
        <div className="acc-main">
          <h1 className="profile-head">Payments & Refunds</h1>
          <IoIosArrowDown color="#909090" />
        </div>
        <p className="profile-desc">Refund Status & Payment Modes</p>
      </div>
      <hr className="underline" />

      <div className="profile-section">
        <div className="acc-main">
          <h1 className="profile-head">Partner Rewards</h1>
          <IoIosArrowDown color="#909090" />
        </div>
        <p className="profile-desc">Earn rewards with every order</p>
      </div>
      <hr className="underline" />

      <div className="profile-section">
        <div className="acc-main">
          <h1 className="profile-head">
            <FcApproval /> GOLD MEMBERSHIP
          </h1>
        </div>
        <p className="profile-desc">
          Get Unlimited Free Delivery & Extra Discounts with Tasty Kitchens PRO.
          Buy @299 for 3 months.
        </p>
      </div>
      <hr className="underline" />

      <h1 className="profile-head"> PAST ORDERS </h1>

      <div className="item-delivery">
        <h1 className="profile-head">Santosh Dhaba</h1>
        <p className="profile-desc">
          Delivered <FcCheckmark />
        </p>
      </div>
      <p>Uppal</p>
      <p className="profile-desc">
        <FaRupeeSign /> 438
      </p>
      <button type="button" className="btnorange">
        Rate Order
      </button>
    </div>
  </>
)
export default Profile
