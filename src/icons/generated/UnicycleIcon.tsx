import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UnicycleIconLight as UnicycleIconLightClassic, UnicycleIconRegular as UnicycleIconRegularClassic, UnicycleIconSolid as UnicycleIconSolidClassic, UnicycleIconThin as UnicycleIconThinClassic } from "../static/classic/u.js";
import { UnicycleIconDefault as UnicycleIconDefaultDuotone, UnicycleIconLight as UnicycleIconLightDuotone, UnicycleIconRegular as UnicycleIconRegularDuotone, UnicycleIconThin as UnicycleIconThinDuotone } from "../static/duotone/u.js";
import { UnicycleIconLight as UnicycleIconLightSharp, UnicycleIconRegular as UnicycleIconRegularSharp, UnicycleIconSolid as UnicycleIconSolidSharp, UnicycleIconThin as UnicycleIconThinSharp } from "../static/sharp/u.js";
import { UnicycleIconLight as UnicycleIconLightSharpDuotone, UnicycleIconRegular as UnicycleIconRegularSharpDuotone, UnicycleIconSolid as UnicycleIconSolidSharpDuotone, UnicycleIconThin as UnicycleIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UnicycleIconLightClassic,
    "regular": UnicycleIconRegularClassic,
    "solid": UnicycleIconSolidClassic,
    "thin": UnicycleIconThinClassic,
  },
  "duotone": {
    "default": UnicycleIconDefaultDuotone,
    "light": UnicycleIconLightDuotone,
    "regular": UnicycleIconRegularDuotone,
    "thin": UnicycleIconThinDuotone,
  },
  "sharp": {
    "light": UnicycleIconLightSharp,
    "regular": UnicycleIconRegularSharp,
    "solid": UnicycleIconSolidSharp,
    "thin": UnicycleIconThinSharp,
  },
  "sharp-duotone": {
    "light": UnicycleIconLightSharpDuotone,
    "regular": UnicycleIconRegularSharpDuotone,
    "solid": UnicycleIconSolidSharpDuotone,
    "thin": UnicycleIconThinSharpDuotone,
  },
};

export const UnicycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
