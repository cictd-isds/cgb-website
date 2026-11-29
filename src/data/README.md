# Government Services Data Management

This directory contains the services data for the government portal. The data is managed in YAML format for easier editing by non-technical users.

## Files

- `services.yaml` - The main data file in YAML format (human-readable, easy to edit)
- `yamlLoader.ts` - Loads and parses the YAML file for the application
- `government.yaml` - Government activities and information data
- `navigation.ts` - Navigation structure for the application
- `README.md` - This documentation file

## Content Design Principle

The services are designed with a user-centric approach that focuses on **what information they can get from the LGU for each service**. This way, it's framed as: **"If you ask, this is the info your LGU can give you."**

This principle ensures that:

- Services are described from the citizen's perspective
- Information is presented as accessible and available upon request
- The language is clear and actionable
- Users understand they can actively seek information from their local government

## How to Edit Services Data

### For Non-Technical Users

1. **Edit the YAML file**: Open `services.yaml` in any text editor
2. **Follow the structure**: The file has a clear hierarchy:
   - `categories` - List of service categories
   - Each category has:
     - `category` - The display name
     - `slug` - URL-friendly identifier (lowercase, hyphens)
     - `description` - A short summary shown on the category card
     - `icon` - A [Lucide icon](https://lucide.dev/icons) name
   - The pages inside a category are listed in `content/services/{slug}/index.yaml`, not here. See `CONTENT-MANAGEMENT.md`.
3. **Add new categories**: Add an entry whose `slug` matches a folder in `content/services/`
4. **Remove services**: Delete the entire entry (including the `-` at the beginning)
5. **Modify services**: Change the `name` or `slug` fields

### YAML Formatting Tips

- **Indentation matters**: Use 2 spaces for each level
- **Lists start with `-`**: Each category and page starts with a dash
- **No commas needed**: Unlike JSON, YAML doesn't require commas
- **Comments allowed**: Lines starting with `#` are comments and will be ignored
- **Quotes optional**: For simple text, quotes are not required

### Example: Adding a New Category

```yaml
- category: 'New Category'
  slug: 'new-category' # must match the folder content/services/new-category/
  description: 'Brief description of what this category covers and what services are available.'
  icon: 'Folder'
```

Then create `content/services/new-category/index.yaml` listing the category's pages:

```yaml
pages:
  - name: 'New Service'
    slug: 'new-service' # content/services/new-category/new-service.md
    description: 'Brief description of the service.'
```

## Development Workflow

1. Edit `services.yaml` with your changes
2. The application automatically loads the YAML file directly - no conversion needed!
3. Changes are reflected immediately in development mode

## File Structure

```yaml
categories:
  - category: 'Category Name' # Display name
    slug: 'category-slug' # URL identifier
    description: 'Summary' # Shown on the category card
    icon: 'Heart' # Lucide icon name
```

## Benefits of YAML Format

- ✅ **Human-readable**: Easy to understand the structure
- ✅ **No syntax errors**: More forgiving than JSON
- ✅ **Comments supported**: Can add explanatory notes
- ✅ **Better hierarchy**: Clear visual structure with indentation
- ✅ **Easy editing**: No need to worry about commas, brackets, or quotes
