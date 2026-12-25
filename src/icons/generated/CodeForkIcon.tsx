import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodeForkIconLight as CodeForkIconLightClassic, CodeForkIconRegular as CodeForkIconRegularClassic, CodeForkIconSolid as CodeForkIconSolidClassic, CodeForkIconThin as CodeForkIconThinClassic } from "../static/classic/c.js";
import { CodeForkIconDefault as CodeForkIconDefaultDuotone, CodeForkIconLight as CodeForkIconLightDuotone, CodeForkIconRegular as CodeForkIconRegularDuotone, CodeForkIconThin as CodeForkIconThinDuotone } from "../static/duotone/c.js";
import { CodeForkIconLight as CodeForkIconLightSharp, CodeForkIconRegular as CodeForkIconRegularSharp, CodeForkIconSolid as CodeForkIconSolidSharp, CodeForkIconThin as CodeForkIconThinSharp } from "../static/sharp/c.js";
import { CodeForkIconLight as CodeForkIconLightSharpDuotone, CodeForkIconRegular as CodeForkIconRegularSharpDuotone, CodeForkIconSolid as CodeForkIconSolidSharpDuotone, CodeForkIconThin as CodeForkIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodeForkIconLightClassic,
    "regular": CodeForkIconRegularClassic,
    "solid": CodeForkIconSolidClassic,
    "thin": CodeForkIconThinClassic,
  },
  "duotone": {
    "default": CodeForkIconDefaultDuotone,
    "light": CodeForkIconLightDuotone,
    "regular": CodeForkIconRegularDuotone,
    "thin": CodeForkIconThinDuotone,
  },
  "sharp": {
    "light": CodeForkIconLightSharp,
    "regular": CodeForkIconRegularSharp,
    "solid": CodeForkIconSolidSharp,
    "thin": CodeForkIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodeForkIconLightSharpDuotone,
    "regular": CodeForkIconRegularSharpDuotone,
    "solid": CodeForkIconSolidSharpDuotone,
    "thin": CodeForkIconThinSharpDuotone,
  },
};

export const CodeForkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
