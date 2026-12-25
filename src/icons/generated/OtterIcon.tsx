import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OtterIconLight as OtterIconLightClassic, OtterIconRegular as OtterIconRegularClassic, OtterIconSolid as OtterIconSolidClassic, OtterIconThin as OtterIconThinClassic } from "../static/classic/o.js";
import { OtterIconDefault as OtterIconDefaultDuotone, OtterIconLight as OtterIconLightDuotone, OtterIconRegular as OtterIconRegularDuotone, OtterIconThin as OtterIconThinDuotone } from "../static/duotone/o.js";
import { OtterIconLight as OtterIconLightSharp, OtterIconRegular as OtterIconRegularSharp, OtterIconSolid as OtterIconSolidSharp, OtterIconThin as OtterIconThinSharp } from "../static/sharp/o.js";
import { OtterIconLight as OtterIconLightSharpDuotone, OtterIconRegular as OtterIconRegularSharpDuotone, OtterIconSolid as OtterIconSolidSharpDuotone, OtterIconThin as OtterIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OtterIconLightClassic,
    "regular": OtterIconRegularClassic,
    "solid": OtterIconSolidClassic,
    "thin": OtterIconThinClassic,
  },
  "duotone": {
    "default": OtterIconDefaultDuotone,
    "light": OtterIconLightDuotone,
    "regular": OtterIconRegularDuotone,
    "thin": OtterIconThinDuotone,
  },
  "sharp": {
    "light": OtterIconLightSharp,
    "regular": OtterIconRegularSharp,
    "solid": OtterIconSolidSharp,
    "thin": OtterIconThinSharp,
  },
  "sharp-duotone": {
    "light": OtterIconLightSharpDuotone,
    "regular": OtterIconRegularSharpDuotone,
    "solid": OtterIconSolidSharpDuotone,
    "thin": OtterIconThinSharpDuotone,
  },
};

export const OtterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
