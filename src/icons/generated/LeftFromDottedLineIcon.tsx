import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeftFromDottedLineIconLight as LeftFromDottedLineIconLightClassic, LeftFromDottedLineIconRegular as LeftFromDottedLineIconRegularClassic, LeftFromDottedLineIconSolid as LeftFromDottedLineIconSolidClassic, LeftFromDottedLineIconThin as LeftFromDottedLineIconThinClassic } from "../static/classic/l.js";
import { LeftFromDottedLineIconDefault as LeftFromDottedLineIconDefaultDuotone, LeftFromDottedLineIconLight as LeftFromDottedLineIconLightDuotone, LeftFromDottedLineIconRegular as LeftFromDottedLineIconRegularDuotone, LeftFromDottedLineIconThin as LeftFromDottedLineIconThinDuotone } from "../static/duotone/l.js";
import { LeftFromDottedLineIconLight as LeftFromDottedLineIconLightSharp, LeftFromDottedLineIconRegular as LeftFromDottedLineIconRegularSharp, LeftFromDottedLineIconSolid as LeftFromDottedLineIconSolidSharp, LeftFromDottedLineIconThin as LeftFromDottedLineIconThinSharp } from "../static/sharp/l.js";
import { LeftFromDottedLineIconLight as LeftFromDottedLineIconLightSharpDuotone, LeftFromDottedLineIconRegular as LeftFromDottedLineIconRegularSharpDuotone, LeftFromDottedLineIconSolid as LeftFromDottedLineIconSolidSharpDuotone, LeftFromDottedLineIconThin as LeftFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeftFromDottedLineIconLightClassic,
    "regular": LeftFromDottedLineIconRegularClassic,
    "solid": LeftFromDottedLineIconSolidClassic,
    "thin": LeftFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": LeftFromDottedLineIconDefaultDuotone,
    "light": LeftFromDottedLineIconLightDuotone,
    "regular": LeftFromDottedLineIconRegularDuotone,
    "thin": LeftFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": LeftFromDottedLineIconLightSharp,
    "regular": LeftFromDottedLineIconRegularSharp,
    "solid": LeftFromDottedLineIconSolidSharp,
    "thin": LeftFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeftFromDottedLineIconLightSharpDuotone,
    "regular": LeftFromDottedLineIconRegularSharpDuotone,
    "solid": LeftFromDottedLineIconSolidSharpDuotone,
    "thin": LeftFromDottedLineIconThinSharpDuotone,
  },
};

export const LeftFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
