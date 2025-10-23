const { GraphQLError } = require('graphql')

module.exports = function NoDuplicateFieldsRule(context) {
  return {
    SelectionSet(node) {
      const seenFields = new Set()
      for (const selection of node.selections) {
        if (selection.kind === 'Field') {
          const name = selection.alias ? selection.alias.value : selection.name.value
          if (seenFields.has(name)) {
            context.reportError(
              new GraphQLError(`Duplicate field "${name}" found in selection set.`, [selection])
            )
          } else {
            seenFields.add(name)
          }
        }
      }
    }
  }
}
