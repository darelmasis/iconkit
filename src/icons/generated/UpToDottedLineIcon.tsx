import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UpToDottedLineIconLight as UpToDottedLineIconLightClassic, UpToDottedLineIconRegular as UpToDottedLineIconRegularClassic, UpToDottedLineIconSolid as UpToDottedLineIconSolidClassic, UpToDottedLineIconThin as UpToDottedLineIconThinClassic } from "../static/classic/u.js";
import { UpToDottedLineIconDefault as UpToDottedLineIconDefaultDuotone, UpToDottedLineIconLight as UpToDottedLineIconLightDuotone, UpToDottedLineIconRegular as UpToDottedLineIconRegularDuotone, UpToDottedLineIconThin as UpToDottedLineIconThinDuotone } from "../static/duotone/u.js";
import { UpToDottedLineIconLight as UpToDottedLineIconLightSharp, UpToDottedLineIconRegular as UpToDottedLineIconRegularSharp, UpToDottedLineIconSolid as UpToDottedLineIconSolidSharp, UpToDottedLineIconThin as UpToDottedLineIconThinSharp } from "../static/sharp/u.js";
import { UpToDottedLineIconLight as UpToDottedLineIconLightSharpDuotone, UpToDottedLineIconRegular as UpToDottedLineIconRegularSharpDuotone, UpToDottedLineIconSolid as UpToDottedLineIconSolidSharpDuotone, UpToDottedLineIconThin as UpToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UpToDottedLineIconLightClassic,
    "regular": UpToDottedLineIconRegularClassic,
    "solid": UpToDottedLineIconSolidClassic,
    "thin": UpToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": UpToDottedLineIconDefaultDuotone,
    "light": UpToDottedLineIconLightDuotone,
    "regular": UpToDottedLineIconRegularDuotone,
    "thin": UpToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": UpToDottedLineIconLightSharp,
    "regular": UpToDottedLineIconRegularSharp,
    "solid": UpToDottedLineIconSolidSharp,
    "thin": UpToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": UpToDottedLineIconLightSharpDuotone,
    "regular": UpToDottedLineIconRegularSharpDuotone,
    "solid": UpToDottedLineIconSolidSharpDuotone,
    "thin": UpToDottedLineIconThinSharpDuotone,
  },
};

export const UpToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
