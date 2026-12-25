import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RightToDottedLineIconLight as RightToDottedLineIconLightClassic, RightToDottedLineIconRegular as RightToDottedLineIconRegularClassic, RightToDottedLineIconSolid as RightToDottedLineIconSolidClassic, RightToDottedLineIconThin as RightToDottedLineIconThinClassic } from "../static/classic/r.js";
import { RightToDottedLineIconDefault as RightToDottedLineIconDefaultDuotone, RightToDottedLineIconLight as RightToDottedLineIconLightDuotone, RightToDottedLineIconRegular as RightToDottedLineIconRegularDuotone, RightToDottedLineIconThin as RightToDottedLineIconThinDuotone } from "../static/duotone/r.js";
import { RightToDottedLineIconLight as RightToDottedLineIconLightSharp, RightToDottedLineIconRegular as RightToDottedLineIconRegularSharp, RightToDottedLineIconSolid as RightToDottedLineIconSolidSharp, RightToDottedLineIconThin as RightToDottedLineIconThinSharp } from "../static/sharp/r.js";
import { RightToDottedLineIconLight as RightToDottedLineIconLightSharpDuotone, RightToDottedLineIconRegular as RightToDottedLineIconRegularSharpDuotone, RightToDottedLineIconSolid as RightToDottedLineIconSolidSharpDuotone, RightToDottedLineIconThin as RightToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RightToDottedLineIconLightClassic,
    "regular": RightToDottedLineIconRegularClassic,
    "solid": RightToDottedLineIconSolidClassic,
    "thin": RightToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": RightToDottedLineIconDefaultDuotone,
    "light": RightToDottedLineIconLightDuotone,
    "regular": RightToDottedLineIconRegularDuotone,
    "thin": RightToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": RightToDottedLineIconLightSharp,
    "regular": RightToDottedLineIconRegularSharp,
    "solid": RightToDottedLineIconSolidSharp,
    "thin": RightToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": RightToDottedLineIconLightSharpDuotone,
    "regular": RightToDottedLineIconRegularSharpDuotone,
    "solid": RightToDottedLineIconSolidSharpDuotone,
    "thin": RightToDottedLineIconThinSharpDuotone,
  },
};

export const RightToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
