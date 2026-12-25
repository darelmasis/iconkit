import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UnicornIconLight as UnicornIconLightClassic, UnicornIconRegular as UnicornIconRegularClassic, UnicornIconSolid as UnicornIconSolidClassic, UnicornIconThin as UnicornIconThinClassic } from "../static/classic/u.js";
import { UnicornIconDefault as UnicornIconDefaultDuotone, UnicornIconLight as UnicornIconLightDuotone, UnicornIconRegular as UnicornIconRegularDuotone, UnicornIconThin as UnicornIconThinDuotone } from "../static/duotone/u.js";
import { UnicornIconLight as UnicornIconLightSharp, UnicornIconRegular as UnicornIconRegularSharp, UnicornIconSolid as UnicornIconSolidSharp, UnicornIconThin as UnicornIconThinSharp } from "../static/sharp/u.js";
import { UnicornIconLight as UnicornIconLightSharpDuotone, UnicornIconRegular as UnicornIconRegularSharpDuotone, UnicornIconSolid as UnicornIconSolidSharpDuotone, UnicornIconThin as UnicornIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UnicornIconLightClassic,
    "regular": UnicornIconRegularClassic,
    "solid": UnicornIconSolidClassic,
    "thin": UnicornIconThinClassic,
  },
  "duotone": {
    "default": UnicornIconDefaultDuotone,
    "light": UnicornIconLightDuotone,
    "regular": UnicornIconRegularDuotone,
    "thin": UnicornIconThinDuotone,
  },
  "sharp": {
    "light": UnicornIconLightSharp,
    "regular": UnicornIconRegularSharp,
    "solid": UnicornIconSolidSharp,
    "thin": UnicornIconThinSharp,
  },
  "sharp-duotone": {
    "light": UnicornIconLightSharpDuotone,
    "regular": UnicornIconRegularSharpDuotone,
    "solid": UnicornIconSolidSharpDuotone,
    "thin": UnicornIconThinSharpDuotone,
  },
};

export const UnicornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
