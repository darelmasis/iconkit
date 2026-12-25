import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UpFromDottedLineIconLight as UpFromDottedLineIconLightClassic, UpFromDottedLineIconRegular as UpFromDottedLineIconRegularClassic, UpFromDottedLineIconSolid as UpFromDottedLineIconSolidClassic, UpFromDottedLineIconThin as UpFromDottedLineIconThinClassic } from "../static/classic/u.js";
import { UpFromDottedLineIconDefault as UpFromDottedLineIconDefaultDuotone, UpFromDottedLineIconLight as UpFromDottedLineIconLightDuotone, UpFromDottedLineIconRegular as UpFromDottedLineIconRegularDuotone, UpFromDottedLineIconThin as UpFromDottedLineIconThinDuotone } from "../static/duotone/u.js";
import { UpFromDottedLineIconLight as UpFromDottedLineIconLightSharp, UpFromDottedLineIconRegular as UpFromDottedLineIconRegularSharp, UpFromDottedLineIconSolid as UpFromDottedLineIconSolidSharp, UpFromDottedLineIconThin as UpFromDottedLineIconThinSharp } from "../static/sharp/u.js";
import { UpFromDottedLineIconLight as UpFromDottedLineIconLightSharpDuotone, UpFromDottedLineIconRegular as UpFromDottedLineIconRegularSharpDuotone, UpFromDottedLineIconSolid as UpFromDottedLineIconSolidSharpDuotone, UpFromDottedLineIconThin as UpFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UpFromDottedLineIconLightClassic,
    "regular": UpFromDottedLineIconRegularClassic,
    "solid": UpFromDottedLineIconSolidClassic,
    "thin": UpFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": UpFromDottedLineIconDefaultDuotone,
    "light": UpFromDottedLineIconLightDuotone,
    "regular": UpFromDottedLineIconRegularDuotone,
    "thin": UpFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": UpFromDottedLineIconLightSharp,
    "regular": UpFromDottedLineIconRegularSharp,
    "solid": UpFromDottedLineIconSolidSharp,
    "thin": UpFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": UpFromDottedLineIconLightSharpDuotone,
    "regular": UpFromDottedLineIconRegularSharpDuotone,
    "solid": UpFromDottedLineIconSolidSharpDuotone,
    "thin": UpFromDottedLineIconThinSharpDuotone,
  },
};

export const UpFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
