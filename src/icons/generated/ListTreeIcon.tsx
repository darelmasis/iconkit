import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListTreeIconLight as ListTreeIconLightClassic, ListTreeIconRegular as ListTreeIconRegularClassic, ListTreeIconSolid as ListTreeIconSolidClassic, ListTreeIconThin as ListTreeIconThinClassic } from "../static/classic/l.js";
import { ListTreeIconDefault as ListTreeIconDefaultDuotone, ListTreeIconLight as ListTreeIconLightDuotone, ListTreeIconRegular as ListTreeIconRegularDuotone, ListTreeIconThin as ListTreeIconThinDuotone } from "../static/duotone/l.js";
import { ListTreeIconLight as ListTreeIconLightSharp, ListTreeIconRegular as ListTreeIconRegularSharp, ListTreeIconSolid as ListTreeIconSolidSharp, ListTreeIconThin as ListTreeIconThinSharp } from "../static/sharp/l.js";
import { ListTreeIconLight as ListTreeIconLightSharpDuotone, ListTreeIconRegular as ListTreeIconRegularSharpDuotone, ListTreeIconSolid as ListTreeIconSolidSharpDuotone, ListTreeIconThin as ListTreeIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListTreeIconLightClassic,
    "regular": ListTreeIconRegularClassic,
    "solid": ListTreeIconSolidClassic,
    "thin": ListTreeIconThinClassic,
  },
  "duotone": {
    "default": ListTreeIconDefaultDuotone,
    "light": ListTreeIconLightDuotone,
    "regular": ListTreeIconRegularDuotone,
    "thin": ListTreeIconThinDuotone,
  },
  "sharp": {
    "light": ListTreeIconLightSharp,
    "regular": ListTreeIconRegularSharp,
    "solid": ListTreeIconSolidSharp,
    "thin": ListTreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListTreeIconLightSharpDuotone,
    "regular": ListTreeIconRegularSharpDuotone,
    "solid": ListTreeIconSolidSharpDuotone,
    "thin": ListTreeIconThinSharpDuotone,
  },
};

export const ListTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
