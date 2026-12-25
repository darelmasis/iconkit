import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  JavaIconDefault,
  JediOrderIconDefault,
  JenkinsIconDefault,
  JiraIconDefault,
  JogetIconDefault,
  JoomlaIconDefault,
  JsIconDefault,
  JsSquareIconDefault,
  JsfiddleIconDefault,
  JuliaIconDefault,
  JxlIconDefault,
} from "../../../icons/static/brands/j.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const JavaVariants = {
  "default": JavaIconDefault,
};

export const JavaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JavaVariants[variant as keyof typeof JavaVariants]
      ?? JavaVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JavaIcon instead. */
export { JavaIcon as Java };

const JediOrderVariants = {
  "default": JediOrderIconDefault,
};

export const JediOrderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JediOrderVariants[variant as keyof typeof JediOrderVariants]
      ?? JediOrderVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JediOrderIcon instead. */
export { JediOrderIcon as JediOrder };

const JenkinsVariants = {
  "default": JenkinsIconDefault,
};

export const JenkinsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JenkinsVariants[variant as keyof typeof JenkinsVariants]
      ?? JenkinsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JenkinsIcon instead. */
export { JenkinsIcon as Jenkins };

const JiraVariants = {
  "default": JiraIconDefault,
};

export const JiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JiraVariants[variant as keyof typeof JiraVariants]
      ?? JiraVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JiraIcon instead. */
export { JiraIcon as Jira };

const JogetVariants = {
  "default": JogetIconDefault,
};

export const JogetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JogetVariants[variant as keyof typeof JogetVariants]
      ?? JogetVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JogetIcon instead. */
export { JogetIcon as Joget };

const JoomlaVariants = {
  "default": JoomlaIconDefault,
};

export const JoomlaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JoomlaVariants[variant as keyof typeof JoomlaVariants]
      ?? JoomlaVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JoomlaIcon instead. */
export { JoomlaIcon as Joomla };

const JsVariants = {
  "default": JsIconDefault,
};

export const JsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JsVariants[variant as keyof typeof JsVariants]
      ?? JsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JsIcon instead. */
export { JsIcon as Js };

const JsSquareVariants = {
  "default": JsSquareIconDefault,
};

export const JsSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JsSquareVariants[variant as keyof typeof JsSquareVariants]
      ?? JsSquareVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JsSquareIcon instead. */
export { JsSquareIcon as JsSquare };

const JsfiddleVariants = {
  "default": JsfiddleIconDefault,
};

export const JsfiddleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JsfiddleVariants[variant as keyof typeof JsfiddleVariants]
      ?? JsfiddleVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JsfiddleIcon instead. */
export { JsfiddleIcon as Jsfiddle };

const JuliaVariants = {
  "default": JuliaIconDefault,
};

export const JuliaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JuliaVariants[variant as keyof typeof JuliaVariants]
      ?? JuliaVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JuliaIcon instead. */
export { JuliaIcon as Julia };

const JxlVariants = {
  "default": JxlIconDefault,
};

export const JxlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JxlVariants[variant as keyof typeof JxlVariants]
      ?? JxlVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JxlIcon instead. */
export { JxlIcon as Jxl };
