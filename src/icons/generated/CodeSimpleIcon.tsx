import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodeSimpleIconLight as CodeSimpleIconLightClassic, CodeSimpleIconRegular as CodeSimpleIconRegularClassic, CodeSimpleIconSolid as CodeSimpleIconSolidClassic, CodeSimpleIconThin as CodeSimpleIconThinClassic } from "../static/classic/c.js";
import { CodeSimpleIconDefault as CodeSimpleIconDefaultDuotone, CodeSimpleIconLight as CodeSimpleIconLightDuotone, CodeSimpleIconRegular as CodeSimpleIconRegularDuotone, CodeSimpleIconThin as CodeSimpleIconThinDuotone } from "../static/duotone/c.js";
import { CodeSimpleIconLight as CodeSimpleIconLightSharp, CodeSimpleIconRegular as CodeSimpleIconRegularSharp, CodeSimpleIconSolid as CodeSimpleIconSolidSharp, CodeSimpleIconThin as CodeSimpleIconThinSharp } from "../static/sharp/c.js";
import { CodeSimpleIconLight as CodeSimpleIconLightSharpDuotone, CodeSimpleIconRegular as CodeSimpleIconRegularSharpDuotone, CodeSimpleIconSolid as CodeSimpleIconSolidSharpDuotone, CodeSimpleIconThin as CodeSimpleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodeSimpleIconLightClassic,
    "regular": CodeSimpleIconRegularClassic,
    "solid": CodeSimpleIconSolidClassic,
    "thin": CodeSimpleIconThinClassic,
  },
  "duotone": {
    "default": CodeSimpleIconDefaultDuotone,
    "light": CodeSimpleIconLightDuotone,
    "regular": CodeSimpleIconRegularDuotone,
    "thin": CodeSimpleIconThinDuotone,
  },
  "sharp": {
    "light": CodeSimpleIconLightSharp,
    "regular": CodeSimpleIconRegularSharp,
    "solid": CodeSimpleIconSolidSharp,
    "thin": CodeSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodeSimpleIconLightSharpDuotone,
    "regular": CodeSimpleIconRegularSharpDuotone,
    "solid": CodeSimpleIconSolidSharpDuotone,
    "thin": CodeSimpleIconThinSharpDuotone,
  },
};

export const CodeSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
