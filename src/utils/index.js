const mapDBToModel = ({
  id,
  title,
  body,
  created_at,
  updated_at,
  username,
}) => ({
  id,
  title,
  body,
  createdAt: created_at,
  updatedAt: updated_at,
  username,
});

module.exports = { mapDBToModel };
