import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeftToDottedLineIconLight as LeftToDottedLineIconLightClassic, LeftToDottedLineIconRegular as LeftToDottedLineIconRegularClassic, LeftToDottedLineIconSolid as LeftToDottedLineIconSolidClassic, LeftToDottedLineIconThin as LeftToDottedLineIconThinClassic } from "../static/classic/l.js";
import { LeftToDottedLineIconDefault as LeftToDottedLineIconDefaultDuotone, LeftToDottedLineIconLight as LeftToDottedLineIconLightDuotone, LeftToDottedLineIconRegular as LeftToDottedLineIconRegularDuotone, LeftToDottedLineIconThin as LeftToDottedLineIconThinDuotone } from "../static/duotone/l.js";
import { LeftToDottedLineIconLight as LeftToDottedLineIconLightSharp, LeftToDottedLineIconRegular as LeftToDottedLineIconRegularSharp, LeftToDottedLineIconSolid as LeftToDottedLineIconSolidSharp, LeftToDottedLineIconThin as LeftToDottedLineIconThinSharp } from "../static/sharp/l.js";
import { LeftToDottedLineIconLight as LeftToDottedLineIconLightSharpDuotone, LeftToDottedLineIconRegular as LeftToDottedLineIconRegularSharpDuotone, LeftToDottedLineIconSolid as LeftToDottedLineIconSolidSharpDuotone, LeftToDottedLineIconThin as LeftToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeftToDottedLineIconLightClassic,
    "regular": LeftToDottedLineIconRegularClassic,
    "solid": LeftToDottedLineIconSolidClassic,
    "thin": LeftToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": LeftToDottedLineIconDefaultDuotone,
    "light": LeftToDottedLineIconLightDuotone,
    "regular": LeftToDottedLineIconRegularDuotone,
    "thin": LeftToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": LeftToDottedLineIconLightSharp,
    "regular": LeftToDottedLineIconRegularSharp,
    "solid": LeftToDottedLineIconSolidSharp,
    "thin": LeftToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeftToDottedLineIconLightSharpDuotone,
    "regular": LeftToDottedLineIconRegularSharpDuotone,
    "solid": LeftToDottedLineIconSolidSharpDuotone,
    "thin": LeftToDottedLineIconThinSharpDuotone,
  },
};

export const LeftToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
