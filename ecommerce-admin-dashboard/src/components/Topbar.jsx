import { useState } from "react";

import {
  FaBell,
  FaSearch
} from "react-icons/fa";

export default function Topbar({
  search,
  setSearch,
  notifications
}) {

  // NOTIFICATION STATE

  const [showNotification, setShowNotification] =
    useState(false);

  return (

    <div className="topbar">

      {/* SEARCH */}

      <div className="search-box">

        <FaSearch className="text-muted" />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* RIGHT SECTION */}

      <div className="d-flex align-items-center gap-4 position-relative">

        {/* NOTIFICATION */}

        <div className="position-relative">

          {/* BELL BUTTON */}

          <button
            className="btn border-0 bg-white position-relative"
            onClick={() =>
              setShowNotification(
                !showNotification
              )
            }
          >

            <FaBell size={22} />

            {/* COUNT */}

            <span
              className="
                position-absolute
                top-0
                start-100
                translate-middle
                badge
                rounded-pill
                bg-danger
              "
            >
              {notifications.length}
            </span>

          </button>

          {/* DROPDOWN */}

          {showNotification && (

            <div
              className="
                bg-white
                shadow-lg
                rounded-4
                p-3
                position-absolute
              "
              style={{
                width: "320px",
                right: "0",
                top: "60px",
                zIndex: 999
              }}
            >

              <h6 className="fw-bold border-bottom pb-2">

                Notifications

              </h6>

              {/* LIST */}

              {notifications.map((item, index) => (

                <div
                  key={index}
                  className="py-3 border-bottom"
                >

                  <small>
                    {item}
                  </small>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* PROFILE */}

        <div className="d-flex align-items-center gap-3">

          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
            className="rounded-circle"
            width="45"
            height="45"
          />

          <div>

            <h6 className="mb-0 fw-bold">
              Komal
            </h6>

            <small className="text-muted">
              Admin
            </small>

          </div>

        </div>

      </div>

    </div>

  );
}