# Object files

There is one YAML file per object (D-113). Each file is named after the object's `id`, for
example `earth.yaml`. Every file must pass `data/schema/object.schema.json` and the checks in
`scripts/data/validate.ts`. These checks run on every pull request as part of `npm run check`.

On its own, `npm run validate:data` runs only the dataset checks, and lists the warnings
as well as the errors.

Content changes need the owner's approval (D-154).
