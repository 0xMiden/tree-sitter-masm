/**
 * @file Miden Assembly grammar for tree-sitter
 * @author Paul Schoenfelder
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const KEYWORD_IDENTIFIERS = [
  "add",
  "adv",
  "adv_map",
  "adv_loadw",
  "adv_pipe",
  "adv_push",
  "adv_stack",
  "and",
  "eval_circuit",
  "assert",
  "assertz",
  "assert_eq",
  "assert_eqw",
  "begin",
  "caller",
  "call",
  "cdrop",
  "cdropw",
  "clk",
  "const",
  "crypto_stream",
  "cswap",
  "cswapw",
  "debug",
  "div",
  "drop",
  "dropw",
  "dup",
  "dupw",
  "dynexec",
  "dyncall",
  "else",
  "emit",
  "end",
  "eq",
  "eqw",
  "ext2add",
  "ext2div",
  "ext2inv",
  "ext2mul",
  "ext2neg",
  "ext2sub",
  "err",
  "exec",
  "exp",
  "exp.u",
  "gt",
  "gte",
  "hash",
  "hperm",
  "hmerge",
  "ilog2",
  "inv",
  "is_odd",
  "local",
  "locaddr",
  "loc_load",
  "loc_loadw",
  "loc_loadw_be",
  "loc_loadw_le",
  "loc_store",
  "loc_storew",
  "loc_storew_be",
  "loc_storew_le",
  "lt",
  "lte",
  "mem",
  "mem_load",
  "mem_loadw",
  "mem_loadw_be",
  "mem_loadw_le",
  "mem_store",
  "mem_storew",
  "mem_storew_be",
  "mem_storew_le",
  "mem_stream",
  "movdn",
  "movdnw",
  "movup",
  "movupw",
  "mtree_merge",
  "mtree_verify",
  "mul",
  "neg",
  "neq",
  "not",
  "or",
  "padw",
  "pow2",
  "proc",
  "procref",
  "push",
  "repeat",
  "reversew",
  "reversedw",
  "sdepth",
  "stack",
  "sub",
  "swap",
  "swapw",
  "swapdw",
  "syscall",
  "trace",
  "u32and",
  "u32assert",
  "u32assert2",
  "u32assertw",
  "u32cast",
  "u32div",
  "u32divmod",
  "u32gt",
  "u32gte",
  "u32lt",
  "u32lte",
  "u32max",
  "u32min",
  "u32mod",
  "u32not",
  "u32or",
  "u32overflowing_add",
  "u32overflowing_add3",
  "u32widening_add",
  "u32widening_add3",
  "u32widening_madd",
  "u32widening_mul",
  "u32overflowing_sub",
  "u32popcnt",
  "u32clz",
  "u32ctz",
  "u32clo",
  "u32cto",
  "u32rotl",
  "u32rotr",
  "u32shl",
  "u32shr",
  "u32split",
  "u32test",
  "u32testw",
  "u32wrapping_add",
  "u32wrapping_add3",
  "u32wrapping_madd",
  "u32wrapping_mul",
  "u32wrapping_sub",
  "u32xor",
  "xor",
  "word",
  "i1",
  "u8",
  "i8",
  "u16",
  "i16",
  "u32",
  "i32",
  "u64",
  "i64",
  "u128",
  "i128",
  "felt",
  "ptr",
  "addrspace",
  "byte",
];

const ZERO_ARITY_OPCODES = [
  "adv_pipe",
  "adv_loadw",
  "and",
  "eval_circuit",
  "caller",
  "cdrop",
  "cdropw",
  "clk",
  "crypto_stream",
  "cswap",
  "cswapw",
  "drop",
  "dropw",
  "dyncall",
  "dynexec",
  "eqw",
  "ext2add",
  "ext2div",
  "ext2inv",
  "ext2mul",
  "ext2neg",
  "ext2sub",
  "fri_ext2fold4",
  "hash",
  "hperm",
  "hmerge",
  "ilog2",
  "inv",
  "is_odd",
  "mem_stream",
  "mtree_get",
  "mtree_merge",
  "mtree_set",
  "neg",
  "not",
  "nop",
  "or",
  "padw",
  "pow2",
  "horner_eval_base",
  "horner_eval_ext",
  "log_precompile",
  "reversew",
  "reversedw",
  "sdepth",
  "swapdw",
  "u32cast",
  "u32overflowing_add3",
  "u32widening_add3",
  "u32widening_madd",
  "u32popcnt",
  "u32clz",
  "u32ctz",
  "u32clo",
  "u32cto",
  "u32split",
  "u32test",
  "u32testw",
  "u32wrapping_add3",
  "u32wrapping_madd",
  "xor",
];

const SYSTEM_EVENTS = [
  "insert_hdword",
  "insert_hdword_d",
  "insert_hqword",
  "insert_hperm",
  "insert_mem",
  "push_mapval",
  "push_mapval_count",
  "has_mapkey",
  "push_mtnode",
];

const ASSERT_OPCODES = [
  "assert",
  "assertz",
  "assert_eq",
  "assert_eqw",
  "u32assert",
  "u32assert2",
  "u32assertw",
  "mtree_verify",
];

const FELT_IMMEDIATE_OPCODES = ["eq", "neq", "add", "sub", "mul", "div", "exp"];
const INTEGER_IMMEDIATE_OPCODES = ["lt", "lte", "gt", "gte"];
const U32_IMMEDIATE_OPCODES = [
  "u32div",
  "u32divmod",
  "u32mod",
  "u32and",
  "u32or",
  "u32xor",
  "u32not",
  "u32wrapping_add",
  "u32wrapping_sub",
  "u32wrapping_mul",
  "u32overflowing_add",
  "u32widening_add",
  "u32overflowing_sub",
  "u32widening_mul",
  "u32shl",
  "u32shr",
  "u32rotl",
  "u32rotr",
  "u32lt",
  "u32lte",
  "u32gt",
  "u32gte",
  "u32min",
  "u32max",
  "mem_load",
  "mem_loadw",
  "mem_loadw_be",
  "mem_loadw_le",
  "mem_store",
  "mem_storew",
  "mem_storew_be",
  "mem_storew_le",
];

const LOCAL_INDEX_OPCODES = [
  "locaddr",
  "loc_load",
  "loc_loadw",
  "loc_loadw_be",
  "loc_loadw_le",
  "loc_store",
  "loc_storew",
  "loc_storew_be",
  "loc_storew_le",
];

const OPTIONAL_STACK_INDEX_OPCODES = ["dup", "dupw", "swap", "swapw"];
const REQUIRED_STACK_INDEX_OPCODES = ["movdn", "movdnw", "movup", "movupw"];
const INVOKE_KINDS = ["exec", "call", "syscall", "procref"];
const PRIMITIVE_TYPES = [
  "word",
  "i1",
  "i8",
  "i16",
  "i32",
  "i64",
  "i128",
  "u8",
  "u16",
  "u32",
  "u64",
  "u128",
  "felt",
];
const INTEGER_TYPES = ["i1", "i8", "i16", "i32", "i64", "i128", "u8", "u16", "u32", "u64", "u128", "felt"];

function sep1(rule, separator) {
  return seq(rule, repeat(seq(separator, rule)));
}

function commaSep(rule) {
  return optional(sep1(rule, ","));
}

function commaSepTrailing(rule) {
  return optional(seq(rule, repeat(seq(",", rule)), optional(",")));
}

export default grammar({
  name: "masm",

  extras: ($) => [/\s+/, $.comment],

  supertypes: ($) => [$.form, $.op, $.type_expr, $.meta_expr],

  word: ($) => $.identifier,

  rules: {
    source_file: ($) => repeat($.form),

    form: ($) =>
      choice(
        $.doc_comment,
        $.type_alias,
        $.enum_declaration,
        $.import,
        $.constant,
        $.advice_map,
        $.entrypoint,
        $.procedure,
      ),

    doc_comment: ($) => prec.right(seq($.doc_comment_line, repeat($.doc_comment_line))),
    doc_comment_line: ($) => token(prec(1, seq("#!", /[^\n]*/))),
    comment: ($) => token(prec(-1, seq("#", /[^\n]*/))),

    import: ($) =>
      seq(
        field("visibility", optional($.visibility)),
        "use",
        field("target", choice($.mast_root, $.path, $.const_path)),
        field("alias", optional($.import_alias)),
      ),

    import_alias: ($) => seq("->", field("name", $._ident)),

    constant: ($) =>
      seq(
        field("visibility", optional($.visibility)),
        "const",
        field("name", $.const_ident),
        "=",
        field("value", $.const_expr),
      ),

    advice_map: ($) =>
      seq(
        "adv_map",
        field("name", $.const_ident),
        field("key", optional($.advice_map_key)),
        "=",
        "[",
        sep1($.felt, ","),
        "]",
      ),

    advice_map_key: ($) => seq("(", field("value", $.word_value), ")"),

    entrypoint: ($) => seq("begin", field("body", $.block), "end"),

    procedure: ($) =>
      seq(
        field("annotations", repeat($.annotation)),
        field("visibility", optional($.visibility)),
        "proc",
        field("name", $.procedure_name),
        field("signature", optional($.function_type)),
        field("body", $.block),
        "end",
      ),

    visibility: ($) => "pub",
    procedure_name: ($) => $._ident,

    function_type: ($) =>
      seq(
        "(",
        commaSepTrailing($.function_param),
        ")",
        field("results", optional($.function_results)),
      ),

    function_param: ($) => seq(field("name", $._bare_ident), ":", field("type", $.type_expr)),

    function_results: ($) => seq("->", choice($.type_expr, $.function_result_list)),

    function_result_list: ($) => seq("(", commaSepTrailing($.function_result), ")"),

    function_result: ($) =>
      choice(
        seq(field("name", $._bare_ident), ":", field("type", $.type_expr)),
        field("type", $.type_expr),
      ),

    type_alias: ($) =>
      seq(
        field("visibility", optional($.visibility)),
        "type",
        field("name", $._bare_ident),
        "=",
        field("value", $.type_expr),
      ),

    enum_declaration: ($) =>
      seq(
        field("visibility", optional($.visibility)),
        "enum",
        field("name", $._bare_ident),
        ":",
        field("repr", $.int_type),
        "{",
        commaSepTrailing($.enum_variant),
        "}",
      ),

    enum_variant: ($) =>
      seq(field("name", $.const_ident), optional(seq("=", field("value", $.const_arithmetic_expr)))),

    type_expr: ($) => choice($.pointer_type, $.array_type, $.struct_type, $.primitive_type, $.path),

    primitive_type: ($) => prec(1, choice(...PRIMITIVE_TYPES)),

    pointer_type: ($) =>
      seq(
        "ptr",
        "<",
        field("pointee", $.type_expr),
        optional(seq(",", "addrspace", "(", field("space", $.address_space), ")")),
        ">",
      ),

    address_space: ($) => choice("byte", "felt"),

    array_type: ($) => seq("[", field("element", $.type_expr), ";", field("length", $.decimal), "]"),

    struct_type: ($) =>
      seq(
        "struct",
        field("repr", optional($.annotation)),
        "{",
        commaSepTrailing($.struct_field),
        "}",
      ),

    struct_field: ($) => seq(field("name", $._bare_ident), ":", field("type", $.type_expr)),

    int_type: ($) => choice(...INTEGER_TYPES),

    annotation: ($) =>
      seq("@", field("name", $._bare_ident), field("arguments", optional($.annotation_arguments))),

    annotation_arguments: ($) =>
      seq("(", choice(prec(1, $.meta_key_value_list), $.meta_expr_list), ")"),

    meta_key_value_list: ($) =>
      seq($.meta_key_value, repeat(seq(",", $.meta_key_value)), optional(",")),

    meta_expr_list: ($) => seq($.meta_expr, repeat(seq(",", $.meta_expr)), optional(",")),

    meta_key_value: ($) => seq(field("name", $._bare_ident), "=", field("value", $.meta_expr)),

    meta_expr: ($) => choice($._bare_ident, $._string_like, $.integer, $.word_value),

    block: ($) => repeat1($.op),

    op: ($) =>
      choice(
        $.assert,
        $.debug,
        $.emit,
        $.trace,
        $.push,
        $.felt_immediate_instruction,
        $.integer_immediate_instruction,
        $.u32_immediate_instruction,
        $.local_instruction,
        $.stack_instruction,
        $.bit_size_instruction,
        $.opcode,
        $.system_event,
        $.if,
        $.while,
        $.repeat,
        $.invoke,
      ),

    opcode: ($) => choice(...ZERO_ARITY_OPCODES),

    system_event: ($) =>
      choice(
        seq("adv", ".", "push_mapvaln", field("padding", optional($.u8_value_immediate))),
        seq("adv", ".", choice(...SYSTEM_EVENTS)),
      ),

    assert: ($) =>
      seq(
        field("kind", choice(...ASSERT_OPCODES)),
        field("err", optional(seq(".", "err", "=", $._imm_error))),
      ),

    debug: ($) =>
      seq(
        "debug",
        ".",
        choice(
          seq("stack", field("count", optional($.u8_immediate))),
          seq("mem", field("start", $.u32_immediate), field("end", $.u32_immediate)),
          seq("mem", field("start", $.u32_immediate)),
          "mem",
          seq("local", field("start", $.u16_immediate), field("end", $.u16_immediate)),
          seq("local", field("start", $.u16_immediate)),
          "local",
          seq("adv_stack", field("count", optional($.u16_immediate))),
        ),
      ),

    emit: ($) =>
      choice(
        "emit",
        seq("emit", ".", field("name", $.const_ident)),
        seq("emit", ".", "event", "(", field("value", $._string_like), ")"),
      ),

    trace: ($) => seq("trace", field("id", $.u32_immediate)),

    push: ($) =>
      choice(
        seq(
          "push",
          ".",
          field("value", $.word_immediate_value),
          "[",
          field("index", $.decimal),
          "]",
        ),
        seq(
          "push",
          ".",
          field("value", $.word_immediate_value),
          "[",
          field("start", $.decimal),
          "..",
          field("end", $.decimal),
          "]",
        ),
        seq("push", ".", field("value", $.word_value)),
        seq("push", ".", field("value", $.push_value), repeat(seq(".", field("value", $.push_value)))),
      ),

    push_value: ($) => choice($.integer, $.const_ident),
    word_immediate_value: ($) => choice($.word_value, $.const_ident),

    felt_immediate_instruction: ($) =>
      seq(choice(...FELT_IMMEDIATE_OPCODES), field("imm", optional($.felt_immediate))),

    integer_immediate_instruction: ($) =>
      seq(choice(...INTEGER_IMMEDIATE_OPCODES), field("imm", optional($.integer_immediate))),

    u32_immediate_instruction: ($) =>
      seq(choice(...U32_IMMEDIATE_OPCODES), field("imm", optional($.u32_immediate))),

    local_instruction: ($) =>
      seq(choice(...LOCAL_INDEX_OPCODES), field("local", $.u16_immediate)),

    stack_instruction: ($) =>
      choice(
        seq("adv_push", field("index", $.u8_value_immediate)),
        seq(choice(...OPTIONAL_STACK_INDEX_OPCODES), field("index", optional($.u8_value_immediate))),
        seq(choice(...REQUIRED_STACK_INDEX_OPCODES), field("index", $.u8_value_immediate)),
      ),

    bit_size_instruction: ($) => seq("exp.u", field("bits", $.decimal)),

    invoke: ($) =>
      seq(
        field("kind", choice(...INVOKE_KINDS)),
        ".",
        choice(field("path", $.path), field("target", $.mast_root)),
      ),

    if: ($) =>
      seq(
        "if",
        ".",
        field("condition", $.condition),
        choice(
          seq("else", field("else_body", $.block)),
          seq(
            field("then_body", $.block),
            optional(seq("else", field("else_body", optional($.block)))),
          ),
        ),
        "end",
      ),

    condition: ($) => choice("true", "false"),

    while: ($) => seq("while", ".", "true", field("body", $.block), "end"),

    repeat: ($) => seq("repeat", field("count", $.u32_immediate), field("body", $.block), "end"),

    felt_immediate: ($) => seq(".", choice($.integer, $.const_ident)),
    integer_immediate: ($) => seq(".", choice($.integer, $.const_ident)),
    u8_immediate: ($) => seq(".", choice($.decimal, $.const_ident)),
    u8_value_immediate: ($) => seq(".", $.decimal),
    u16_immediate: ($) => seq(".", choice($.decimal, $.const_ident)),
    u32_immediate: ($) => seq(".", choice($.decimal, $.hex, $.binary, $.const_ident)),
    _imm_error: ($) => choice($._string_like, $.const_ident),

    const_expr: ($) =>
      choice(
        $.const_term,
        prec.left(1, seq(field("lhs", $.const_expr), "+", field("rhs", $.const_expr100))),
        prec.left(1, seq(field("lhs", $.const_expr), "-", field("rhs", $.const_expr100))),
      ),

    const_expr100: ($) =>
      choice(
        $.const_term,
        prec.left(2, seq(field("lhs", $.const_expr100), "*", field("rhs", $.const_term))),
        prec.left(2, seq(field("lhs", $.const_expr100), "/", field("rhs", $.const_term))),
        prec.left(2, seq(field("lhs", $.const_expr100), "//", field("rhs", $.const_term))),
      ),

    const_arithmetic_expr: ($) =>
      choice(
        $.numeric_const_term,
        prec.left(
          1,
          seq(field("lhs", $.const_arithmetic_expr), "+", field("rhs", $.const_arithmetic_expr100)),
        ),
        prec.left(
          1,
          seq(field("lhs", $.const_arithmetic_expr), "-", field("rhs", $.const_arithmetic_expr100)),
        ),
      ),

    const_arithmetic_expr100: ($) =>
      choice(
        $.numeric_const_term,
        prec.left(
          2,
          seq(field("lhs", $.const_arithmetic_expr100), "*", field("rhs", $.numeric_const_term)),
        ),
        prec.left(
          2,
          seq(field("lhs", $.const_arithmetic_expr100), "/", field("rhs", $.numeric_const_term)),
        ),
        prec.left(
          2,
          seq(field("lhs", $.const_arithmetic_expr100), "//", field("rhs", $.numeric_const_term)),
        ),
      ),

    const_hash_expr: ($) =>
      choice(
        seq("word", "(", field("value", $._string_like), ")"),
        seq("event", "(", field("value", $._string_like), ")"),
      ),

    const_term: ($) =>
      choice(
        $.const_group,
        $.integer,
        $.word_value,
        $._string_like,
        $.const_path,
        $.const_hash_expr,
      ),

    numeric_const_term: ($) =>
      choice(seq("(", $.const_arithmetic_expr, ")"), $.integer, $.const_path),

    const_group: ($) => seq("(", field("expr", $.const_expr), ")"),

    path: ($) => choice($.absolute_path, $.relative_path),

    relative_path: ($) => seq($._path_component, repeat(seq("::", $._path_component))),
    absolute_path: ($) => seq("::", $._path_component, repeat(seq("::", $._path_component))),

    const_path: ($) => choice($.absolute_const_path, $.relative_const_path),

    relative_const_path: ($) =>
      seq(optional(seq($._path_component, repeat(seq("::", $._path_component)), "::")), $.const_ident),

    absolute_const_path: ($) =>
      seq(
        "::",
        optional(seq($._path_component, repeat(seq("::", $._path_component)), "::")),
        $.const_ident,
      ),

    mast_root: ($) => $.hex_word,

    _path_component: ($) => $._ident,
    _bare_ident: ($) => choice($.identifier, alias($.keyword_identifier, $.identifier)),
    _ident: ($) => choice($._bare_ident, $.quoted_ident),
    _string_like: ($) => choice($.string, $.quoted_ident),

    keyword_identifier: ($) => choice(...KEYWORD_IDENTIFIERS),

    identifier: ($) =>
      token(
        choice(
          /\$(kernel|exec)/,
          /[a-z][A-Za-z0-9_]*/,
          /[A-Z_][A-Za-z0-9_]*[a-z][A-Za-z0-9_]*/,
        ),
      ),

    const_ident: ($) => token(choice(/[A-Z][A-Z0-9_]*/, /_[A-Z0-9_]+/)),

    quoted_ident: ($) => token(prec(2, /"[^"\\\s\n]*"/)),
    string: ($) => token(prec(1, seq('"', repeat(choice(/[^"\\\n]+/, /\\./)), '"'))),

    number: ($) => choice($.integer, $.binary),
    integer: ($) => choice($.decimal, $.hex),
    decimal: ($) => token(/[0-9]+/),
    hex_word: ($) => token(prec(3, /0x[0-9a-fA-F]{64}/)),
    hex: ($) => token(prec(2, /0x[0-9a-fA-F]+/)),
    binary: ($) => token(/0b[01]{1,32}/),

    word_value: ($) => choice($.word, $.hex_word),
    word: ($) => seq("[", $.felt, ",", $.felt, ",", $.felt, ",", $.felt, "]"),
    felt: ($) => $.integer,
  },
});
