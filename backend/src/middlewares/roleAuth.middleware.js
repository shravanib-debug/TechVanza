/**
 * Role-based access control middleware
 * Validates user roles and permissions for the three-stakeholder system
 */

/**
 * Middleware to check if user has required role(s)
 * @param {string|string[]} allowedRoles - Single role or array of allowed roles
 * @returns {Function} Express middleware function
 */
const requireRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Authentication required' });
        }

        const userRole = req.user.role;
        const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

        if (!roles.includes(userRole)) {
            return res.status(403).json({ 
                message: `Access denied. Required role(s): ${roles.join(', ')}. Your role: ${userRole}` 
            });
        }

        next();
    };
};

/**
 * Specific role middleware functions for the three-stakeholder system
 */

// Generator-only access (can only create waste listings)
const generatorOnly = requireRole('generator');

// Recycler-only access (can buy waste, create recycled material listings)
const recyclerOnly = requireRole('recycler');

// Manufacturer-only access (can buy recycled materials, post requirements)
const manufacturerOnly = requireRole('manufacturer');

// Supplier access (generators and recyclers - can create listings)
const supplierOnly = requireRole(['generator', 'recycler']);

// Buyer access (recyclers and manufacturers - can purchase materials)
const buyerOnly = requireRole(['recycler', 'manufacturer']);

// Admin access
const adminOnly = requireRole('admin');

// Multi-role access
const anyRole = requireRole(['generator', 'recycler', 'manufacturer', 'admin']);

/**
 * Validates resource ownership for role-based operations
 * @param {string} resourceIdParam - Parameter name for resource ID in req.params
 * @param {Function} getResourceOwner - Function to get resource owner ID
 * @returns {Function} Express middleware function
 */
const validateOwnership = (resourceIdParam, getResourceOwner) => {
    return async (req, res, next) => {
        try {
            const resourceId = req.params[resourceIdParam];
            const ownerId = await getResourceOwner(resourceId);
            
            if (!ownerId) {
                return res.status(404).json({ message: 'Resource not found' });
            }

            if (ownerId.toString() !== req.user.id) {
                return res.status(403).json({ message: 'Access denied. You can only access your own resources.' });
            }

            next();
        } catch (error) {
            return res.status(500).json({ message: 'Error validating ownership', error: error.message });
        }
    };
};

/**
 * Validates business logic for the circular economy workflow
 */

// Validates that generators can only create waste listings
const validateGeneratorListing = (req, res, next) => {
    if (req.user.role === 'generator' && req.body.sourceType && req.body.sourceType !== 'waste') {
        return res.status(400).json({ 
            message: 'Generators can only create waste listings (sourceType: waste)' 
        });
    }
    next();
};

// Validates that recyclers can only create recycled material listings
const validateRecyclerListing = (req, res, next) => {
    if (req.user.role === 'recycler' && req.body.sourceType && req.body.sourceType !== 'recycled') {
        return res.status(400).json({ 
            message: 'Recyclers can only create recycled material listings (sourceType: recycled)' 
        });
    }
    next();
};

// Validates that manufacturers cannot create listings
const validateManufacturerAccess = (req, res, next) => {
    if (req.user.role === 'manufacturer') {
        return res.status(403).json({ 
            message: 'Manufacturers cannot create listings. Use requirements instead.' 
        });
    }
    next();
};

module.exports = {
    requireRole,
    generatorOnly,
    recyclerOnly,
    manufacturerOnly,
    supplierOnly,
    buyerOnly,
    adminOnly,
    anyRole,
    validateOwnership,
    validateGeneratorListing,
    validateRecyclerListing,
    validateManufacturerAccess
};