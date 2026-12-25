import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListTimelineIconLight as ListTimelineIconLightClassic, ListTimelineIconRegular as ListTimelineIconRegularClassic, ListTimelineIconSolid as ListTimelineIconSolidClassic, ListTimelineIconThin as ListTimelineIconThinClassic } from "../static/classic/l.js";
import { ListTimelineIconDefault as ListTimelineIconDefaultDuotone, ListTimelineIconLight as ListTimelineIconLightDuotone, ListTimelineIconRegular as ListTimelineIconRegularDuotone, ListTimelineIconThin as ListTimelineIconThinDuotone } from "../static/duotone/l.js";
import { ListTimelineIconLight as ListTimelineIconLightSharp, ListTimelineIconRegular as ListTimelineIconRegularSharp, ListTimelineIconSolid as ListTimelineIconSolidSharp, ListTimelineIconThin as ListTimelineIconThinSharp } from "../static/sharp/l.js";
import { ListTimelineIconLight as ListTimelineIconLightSharpDuotone, ListTimelineIconRegular as ListTimelineIconRegularSharpDuotone, ListTimelineIconSolid as ListTimelineIconSolidSharpDuotone, ListTimelineIconThin as ListTimelineIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListTimelineIconLightClassic,
    "regular": ListTimelineIconRegularClassic,
    "solid": ListTimelineIconSolidClassic,
    "thin": ListTimelineIconThinClassic,
  },
  "duotone": {
    "default": ListTimelineIconDefaultDuotone,
    "light": ListTimelineIconLightDuotone,
    "regular": ListTimelineIconRegularDuotone,
    "thin": ListTimelineIconThinDuotone,
  },
  "sharp": {
    "light": ListTimelineIconLightSharp,
    "regular": ListTimelineIconRegularSharp,
    "solid": ListTimelineIconSolidSharp,
    "thin": ListTimelineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListTimelineIconLightSharpDuotone,
    "regular": ListTimelineIconRegularSharpDuotone,
    "solid": ListTimelineIconSolidSharpDuotone,
    "thin": ListTimelineIconThinSharpDuotone,
  },
};

export const ListTimelineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
