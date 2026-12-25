import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindowMinimizeIconLight as WindowMinimizeIconLightClassic, WindowMinimizeIconRegular as WindowMinimizeIconRegularClassic, WindowMinimizeIconSolid as WindowMinimizeIconSolidClassic, WindowMinimizeIconThin as WindowMinimizeIconThinClassic } from "../static/classic/w.js";
import { WindowMinimizeIconLight as WindowMinimizeIconLightDuotone, WindowMinimizeIconRegular as WindowMinimizeIconRegularDuotone, WindowMinimizeIconThin as WindowMinimizeIconThinDuotone } from "../static/duotone/w.js";
import { WindowMinimizeIconLight as WindowMinimizeIconLightSharp, WindowMinimizeIconRegular as WindowMinimizeIconRegularSharp, WindowMinimizeIconSolid as WindowMinimizeIconSolidSharp, WindowMinimizeIconThin as WindowMinimizeIconThinSharp } from "../static/sharp/w.js";
import { WindowMinimizeIconLight as WindowMinimizeIconLightSharpDuotone, WindowMinimizeIconRegular as WindowMinimizeIconRegularSharpDuotone, WindowMinimizeIconThin as WindowMinimizeIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindowMinimizeIconLightClassic,
    "regular": WindowMinimizeIconRegularClassic,
    "solid": WindowMinimizeIconSolidClassic,
    "thin": WindowMinimizeIconThinClassic,
  },
  "duotone": {
    "light": WindowMinimizeIconLightDuotone,
    "regular": WindowMinimizeIconRegularDuotone,
    "thin": WindowMinimizeIconThinDuotone,
  },
  "sharp": {
    "light": WindowMinimizeIconLightSharp,
    "regular": WindowMinimizeIconRegularSharp,
    "solid": WindowMinimizeIconSolidSharp,
    "thin": WindowMinimizeIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindowMinimizeIconLightSharpDuotone,
    "regular": WindowMinimizeIconRegularSharpDuotone,
    "thin": WindowMinimizeIconThinSharpDuotone,
  },
};

export const WindowMinimizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
