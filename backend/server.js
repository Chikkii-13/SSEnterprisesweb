
app.post("/api/tracking/track", async (req, res) => {
  try {
    // Accept the array sent by TrackParcel.jsx
    const numbers = Array.isArray(req.body.trackingNumbers)
      ? req.body.trackingNumbers
      : req.body.trackingNumber
        ? [req.body.trackingNumber]
        : [];

    const trackingNumbers = numbers
      .map(number => String(number).trim())
      .filter(Boolean);

    if (trackingNumbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter your AWB number."
      });
    }

    if (trackingNumbers.length > 50) {
      return res.status(400).json({
        success: false,
        message: "You can track a maximum of 50 AWBs at a time."
      });
    }

    if (!AFTERSHIP_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "AfterShip API key is missing."
      });
    }

    // Format dates received from the tracking service
    const formatDate = (value) => {
      if (!value) return "";

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return String(value);
      }

      return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
    };

    const formatTime = (value) => {
      if (!value) return "";

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return "";
      }

      return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });
    };

    // Fetch each AWB separately
    const results = await Promise.all(
      trackingNumbers.map(async (number) => {
        try {
          console.log("Tracking AWB:", number);

          let tracking = null;

          // 1. Search for an existing tracking
          const searchResponse = await axios.get(
            `${AFTERSHIP_BASE_URL}/trackings`,
            {
              headers: aftershipHeaders,
              params: {
                tracking_numbers: number,
                slug: "trackon"
              }
            }
          );

          tracking =
            searchResponse.data?.data?.trackings?.find(
              item =>
                item.tracking_number === number &&
                item.slug === "trackon"
            ) || null;

          // 2. Create tracking if it does not exist
          if (!tracking) {
            try {
              const createResponse = await axios.post(
                `${AFTERSHIP_BASE_URL}/trackings`,
                {
                  tracking_number: number,
                  slug: "trackon"
                },
                {
                  headers: aftershipHeaders
                }
              );

              tracking = createResponse.data?.data || null;

            } catch (createError) {
              // Search again if the tracking already exists
              if (
                createError.response?.status === 400 ||
                createError.response?.status === 409
              ) {
                const retryResponse = await axios.get(
                  `${AFTERSHIP_BASE_URL}/trackings`,
                  {
                    headers: aftershipHeaders,
                    params: {
                      tracking_numbers: number,
                      slug: "trackon"
                    }
                  }
                );

                tracking =
                  retryResponse.data?.data?.trackings?.find(
                    item =>
                      item.tracking_number === number &&
                      item.slug === "trackon"
                  ) || null;
              } else {
                throw createError;
              }
            }
          }

          if (!tracking) {
            return {
              trackingNumber: number,
              error: "Tracking information not found."
            };
          }

          // 3. Fetch the latest details
          if (tracking.id) {
            const detailResponse = await axios.get(
              `${AFTERSHIP_BASE_URL}/trackings/${tracking.id}`,
              {
                headers: aftershipHeaders
              }
            );

            tracking = detailResponse.data?.data || tracking;
          }

          // 4. Get actual checkpoints
          const checkpoints = Array.isArray(tracking.checkpoints)
            ? tracking.checkpoints
            : [];

          const sortedCheckpoints = [...checkpoints].sort(
            (a, b) =>
              new Date(b.checkpoint_time || 0) -
              new Date(a.checkpoint_time || 0)
          );

          // 5. Format tracking history
          const events = sortedCheckpoints.map(checkpoint => ({
            status:
              checkpoint.subtag_message ||
              checkpoint.message ||
              checkpoint.tag ||
              "Shipment Update",

            location:
              checkpoint.location ||
              checkpoint.city ||
              "",

            date: formatDate(checkpoint.checkpoint_time),

            time: formatTime(checkpoint.checkpoint_time),

            message: checkpoint.message || ""
          }));

          const latestCheckpoint = sortedCheckpoints[0];

          // 6. Get actual expected delivery date if available
          const expectedDate =
            tracking.courier_estimated_delivery_date
              ?.estimated_delivery_date ||
            tracking.latest_estimated_delivery?.datetime ||
            tracking.first_estimated_delivery?.datetime ||
            "";

          // 7. Return data in the format React expects
          return {
            trackingNumber: number,

            carrier: "Trackon",

            status:
              latestCheckpoint?.subtag_message ||
              latestCheckpoint?.message ||
              tracking.subtag_message ||
              tracking.tag ||
              "Tracking information not available.",

            currentLocation:
              latestCheckpoint?.location ||
              latestCheckpoint?.city ||
              "",

            bookingDate: formatDate(
              tracking.shipment_pickup_date ||
              tracking.tracking_ship_date ||
              tracking.ship_date
            ),

            expectedDelivery: formatDate(expectedDate),

            events
          };

        } catch (error) {
          console.error(
            `AWB ${number} tracking error:`,
            error.response?.data || error.message
          );

          return {
            trackingNumber: number,
            error:
              error.response?.data?.meta?.message ||
              error.response?.data?.message ||
              "Unable to fetch tracking details."
          };
        }
      })
    );

    console.log("Tracking results prepared:", results.length);

    // Match the frontend's response.data.results
    return res.json({
      success: true,
      results
    });

  } catch (error) {
    console.error(
      "Tracking API error:",
      error.response?.data || error.message
    );

    return res.status(
      error.response?.status || 500
    ).json({
      success: false,
      message:
        error.response?.data?.meta?.message ||
        error.response?.data?.message ||
        "Unable to track parcel."
    });
  }
});
