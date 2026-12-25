import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RightFromDottedLineIconLight as RightFromDottedLineIconLightClassic, RightFromDottedLineIconRegular as RightFromDottedLineIconRegularClassic, RightFromDottedLineIconSolid as RightFromDottedLineIconSolidClassic, RightFromDottedLineIconThin as RightFromDottedLineIconThinClassic } from "../static/classic/r.js";
import { RightFromDottedLineIconDefault as RightFromDottedLineIconDefaultDuotone, RightFromDottedLineIconLight as RightFromDottedLineIconLightDuotone, RightFromDottedLineIconRegular as RightFromDottedLineIconRegularDuotone, RightFromDottedLineIconThin as RightFromDottedLineIconThinDuotone } from "../static/duotone/r.js";
import { RightFromDottedLineIconLight as RightFromDottedLineIconLightSharp, RightFromDottedLineIconRegular as RightFromDottedLineIconRegularSharp, RightFromDottedLineIconSolid as RightFromDottedLineIconSolidSharp, RightFromDottedLineIconThin as RightFromDottedLineIconThinSharp } from "../static/sharp/r.js";
import { RightFromDottedLineIconLight as RightFromDottedLineIconLightSharpDuotone, RightFromDottedLineIconRegular as RightFromDottedLineIconRegularSharpDuotone, RightFromDottedLineIconSolid as RightFromDottedLineIconSolidSharpDuotone, RightFromDottedLineIconThin as RightFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RightFromDottedLineIconLightClassic,
    "regular": RightFromDottedLineIconRegularClassic,
    "solid": RightFromDottedLineIconSolidClassic,
    "thin": RightFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": RightFromDottedLineIconDefaultDuotone,
    "light": RightFromDottedLineIconLightDuotone,
    "regular": RightFromDottedLineIconRegularDuotone,
    "thin": RightFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": RightFromDottedLineIconLightSharp,
    "regular": RightFromDottedLineIconRegularSharp,
    "solid": RightFromDottedLineIconSolidSharp,
    "thin": RightFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": RightFromDottedLineIconLightSharpDuotone,
    "regular": RightFromDottedLineIconRegularSharpDuotone,
    "solid": RightFromDottedLineIconSolidSharpDuotone,
    "thin": RightFromDottedLineIconThinSharpDuotone,
  },
};

export const RightFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
