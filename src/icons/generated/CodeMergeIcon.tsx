import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodeMergeIconLight as CodeMergeIconLightClassic, CodeMergeIconRegular as CodeMergeIconRegularClassic, CodeMergeIconSolid as CodeMergeIconSolidClassic, CodeMergeIconThin as CodeMergeIconThinClassic } from "../static/classic/c.js";
import { CodeMergeIconDefault as CodeMergeIconDefaultDuotone, CodeMergeIconLight as CodeMergeIconLightDuotone, CodeMergeIconRegular as CodeMergeIconRegularDuotone, CodeMergeIconThin as CodeMergeIconThinDuotone } from "../static/duotone/c.js";
import { CodeMergeIconLight as CodeMergeIconLightSharp, CodeMergeIconRegular as CodeMergeIconRegularSharp, CodeMergeIconSolid as CodeMergeIconSolidSharp, CodeMergeIconThin as CodeMergeIconThinSharp } from "../static/sharp/c.js";
import { CodeMergeIconLight as CodeMergeIconLightSharpDuotone, CodeMergeIconRegular as CodeMergeIconRegularSharpDuotone, CodeMergeIconSolid as CodeMergeIconSolidSharpDuotone, CodeMergeIconThin as CodeMergeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodeMergeIconLightClassic,
    "regular": CodeMergeIconRegularClassic,
    "solid": CodeMergeIconSolidClassic,
    "thin": CodeMergeIconThinClassic,
  },
  "duotone": {
    "default": CodeMergeIconDefaultDuotone,
    "light": CodeMergeIconLightDuotone,
    "regular": CodeMergeIconRegularDuotone,
    "thin": CodeMergeIconThinDuotone,
  },
  "sharp": {
    "light": CodeMergeIconLightSharp,
    "regular": CodeMergeIconRegularSharp,
    "solid": CodeMergeIconSolidSharp,
    "thin": CodeMergeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodeMergeIconLightSharpDuotone,
    "regular": CodeMergeIconRegularSharpDuotone,
    "solid": CodeMergeIconSolidSharpDuotone,
    "thin": CodeMergeIconThinSharpDuotone,
  },
};

export const CodeMergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
